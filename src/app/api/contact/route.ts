import { NextResponse, type NextRequest } from "next/server";
import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import {
  contactFieldsSchema,
  isHoneypotTriggered,
  MAX_CONTACT_BODY_BYTES,
} from "@/lib/contact-schema";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

function getClientIp(requestHeaders: Headers): string {
  const candidates = [
    requestHeaders.get("x-vercel-forwarded-for"),
    requestHeaders.get("cf-connecting-ip"),
    requestHeaders.get("x-real-ip"),
    requestHeaders.get("x-forwarded-for"),
  ];
  for (const candidate of candidates) {
    const ip = candidate?.split(",")[0]?.trim();
    if (ip) return ip;
  }
  return "unknown";
}

export async function POST(request: NextRequest) {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_CONTACT_BODY_BYTES) {
    return NextResponse.json(
      { message: "That message is too large. Please shorten it and try again." },
      { status: 413 },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      {
        message: "We couldn’t read that request. Please check the form and try again.",
      },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_CONTACT_BODY_BYTES) {
    return NextResponse.json(
      { message: "That message is too large. Please shorten it and try again." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      {
        message: "We couldn’t read that request. Please check the form and try again.",
      },
      { status: 400 },
    );
  }

  if (isHoneypotTriggered(body)) {
    return NextResponse.json({
      message: "Thanks — your message is on its way.",
    });
  }

  const parsed = contactFieldsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message:
          parsed.error.issues[0]?.message ??
          "Some details need attention. Please check the form and try again.",
      },
      { status: 400 },
    );
  }

  const {
    UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN,
    RESEND_API_KEY,
    CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL,
  } = process.env;

  if (
    !UPSTASH_REDIS_REST_URL ||
    !UPSTASH_REDIS_REST_TOKEN ||
    !RESEND_API_KEY ||
    !CONTACT_FROM_EMAIL ||
    !CONTACT_TO_EMAIL
  ) {
    return NextResponse.json(
      {
        message:
          "The project brief form isn’t connected yet. Your message was not sent — please reach out on WhatsApp or email directly instead.",
      },
      { status: 503 },
    );
  }

  const requestHeaders = await headers();
  const clientIp = getClientIp(requestHeaders);

  const redis = Redis.fromEnv();
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "10 m"),
    prefix: "kimtech:contact",
  });

  let limit: Awaited<ReturnType<typeof limiter.limit>>;
  try {
    limit = await limiter.limit(clientIp);
  } catch {
    console.error("KimTech contact rate limiter is unavailable.");
    return NextResponse.json(
      {
        message:
          "The project brief form is temporarily unavailable. Your message was not sent — please try WhatsApp or email instead.",
      },
      { status: 503 },
    );
  }

  if (!limit.success) {
    return NextResponse.json(
      {
        message:
          "You’ve sent several messages recently. Please try again in a little while or use WhatsApp.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(
            Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000)),
          ),
        },
      },
    );
  }

  const { name, business, email, phone, message } = parsed.data;
  const resend = new Resend(RESEND_API_KEY);

  const safeName = escapeHtml(name);
  const safeBusiness = escapeHtml(business || "Not provided");
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "Not provided");
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  try {
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: "New KimTech project inquiry",
      text: [
        `Name: ${name}`,
        `Business: ${business || "Not provided"}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        "",
        message,
      ].join("\n"),
      html: `<h2>New project inquiry</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Business:</strong> ${safeBusiness}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Phone:</strong> ${safePhone}</p><p><strong>Message:</strong><br>${safeMessage}</p>`,
    });

    if (error) {
      console.error("KimTech contact email delivery failed.");
      return NextResponse.json(
        {
          message:
            "The message couldn’t be delivered right now. Please try WhatsApp or email directly instead.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: "Thanks — your project brief has been sent.",
    });
  } catch {
    console.error("KimTech contact email delivery failed.");
    return NextResponse.json(
      {
        message:
          "The message couldn’t be delivered right now. Please try WhatsApp or email directly instead.",
      },
      { status: 502 },
    );
  }
}
