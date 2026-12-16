import { NextResponse, type NextRequest } from "next/server";
import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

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

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 20_000) {
    return NextResponse.json(
      { message: "That message is too large. Please shorten it and try again." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        message: "We couldn’t read that request. Please check the form and try again.",
      },
      { status: 400 },
    );
  }

  if (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof body.website === "string" &&
    body.website.length > 0
  ) {
    return NextResponse.json({
      message: "Thanks — your message is on its way.",
    });
  }

  const parsed = contactSchema.safeParse(body);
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
    RESEND_FROM_EMAIL,
    CONTACT_EMAIL,
  } = process.env;

  if (
    !UPSTASH_REDIS_REST_URL ||
    !UPSTASH_REDIS_REST_TOKEN ||
    !RESEND_API_KEY ||
    !RESEND_FROM_EMAIL ||
    !CONTACT_EMAIL ||
    CONTACT_EMAIL.includes(".TODO")
  ) {
    return NextResponse.json(
      {
        message:
          "The project brief form isn’t connected yet. Please start a conversation on WhatsApp instead.",
      },
      { status: 503 },
    );
  }

  const requestHeaders = await headers();
  const clientIp =
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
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
          "The project brief form is temporarily unavailable. Please try WhatsApp instead.",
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
      from: RESEND_FROM_EMAIL,
      to: CONTACT_EMAIL,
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
            "The message couldn’t be delivered right now. Please try WhatsApp instead.",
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
          "The message couldn’t be delivered right now. Please try WhatsApp instead.",
      },
      { status: 502 },
    );
  }
}
