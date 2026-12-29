import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { sanitizeContactInterest } from "@/lib/contact-schema";
import { getWhatsAppUrl, site } from "@data/site";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell Kim about your website, automation, or digital product idea. Based in Nairobi and available for remote projects.",
  openGraph: {
    title: `Start a project | ${site.name}`,
    description:
      "Share your goals through the project brief form or start a quick conversation on WhatsApp.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — I build systems that grow businesses.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
    title: `Start a project | ${site.name}`,
    description:
      "Share your goals through the project brief form or start a quick conversation on WhatsApp.",
  },
};

type ContactPageProps = {
  searchParams: Promise<{ service?: string; plan?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service, plan } = await searchParams;
  const matchedInterest = sanitizeContactInterest(service, plan);
  const safeInterest = matchedInterest?.value ?? "";

  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="hero-eyebrow">Contact</p>
          <h1>Tell me what you’re building.</h1>
          <p>
            A useful first conversation starts with your goals, your users, and what
            would make this project a success.
          </p>
        </div>
      </section>

      <section className="section-block contact-page-section">
        <div className="container contact-layout">
          <aside className="contact-copy">
            <h2>Let’s find the right next step.</h2>
            <p>
              Share what you know so far. You don’t need a finished brief to get
              started.
            </p>
            <div className="contact-shortcuts">
              <a
                className="shortcut-card"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <span className="shortcut-icon">
                  <MessageCircle size={19} aria-hidden="true" />
                </span>
                <span>
                  <strong>Chat on WhatsApp</strong>
                  <small>Start a quick conversation</small>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="shortcut-card" href={`mailto:${site.email}`}>
                <span className="shortcut-icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <span>
                  <strong>Email</strong>
                  <small>{site.email}</small>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-meta-list">
              <p>
                <MapPin size={16} aria-hidden="true" />
                {site.location} · Remote-friendly
              </p>
              <p>
                <Clock3 size={16} aria-hidden="true" />
                Replies within one business day
              </p>
            </div>
            <div className="expectations-box">
              <h3>What to expect</h3>
              <ol>
                <li>I’ll respond within one business day.</li>
                <li>We’ll clarify goals, timing, and constraints.</li>
                <li>You’ll get a written scope before work begins.</li>
              </ol>
            </div>
          </aside>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="form-step">PROJECT BRIEF</span>
              <h2>Share the details.</h2>
              <p>
                {matchedInterest
                  ? matchedInterest.kind === "plan"
                    ? `Tell me a little more about the ${safeInterest} package.`
                    : `Tell me a little more about your ${safeInterest.toLowerCase()} project.`
                  : "A few details help me prepare for our first conversation."}
              </p>
            </div>
            <ContactForm
              key={safeInterest}
              initialMessage={safeInterest ? `I’m interested in ${safeInterest}. ` : ""}
            />
            <p className="privacy-note">
              Your details are used only to respond to this inquiry. See the{" "}
              <Link href="/privacy">privacy policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
