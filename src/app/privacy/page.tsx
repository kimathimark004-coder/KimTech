import type { Metadata } from "next";
import { site } from "@data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How KimTech handles information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <div className="page-shell legal-page">
      <div className="container legal-content">
        <p className="hero-eyebrow">Privacy</p>
        <h1>Your information, handled with care.</h1>
        <p className="legal-updated">Last updated: December 2026</p>

        <h2>Information you share</h2>
        <p>
          If you send a project inquiry, KimTech receives the name, email, optional
          business and phone details, and message you submit. Please avoid including
          sensitive personal or financial information.
        </p>

        <h2>How it is used</h2>
        <p>
          Information from an inquiry is used to respond to you and discuss the project.
          It is not sold or used to build advertising profiles. Messages may be
          processed by the email-delivery provider configured for this website.
        </p>

        <h2>Storage and retention</h2>
        <p>
          This website does not maintain a public account or user database. Inquiry
          messages may remain in the configured email provider’s systems and inboxes for
          as long as needed for correspondence or applicable record-keeping.
        </p>

        <h2>Cookies and analytics</h2>
        <p>
          Optional privacy-friendly analytics are disabled unless an analytics domain is
          configured. If enabled, the analytics provider may process basic usage
          information under its own privacy terms.
        </p>

        <h2>Your choices</h2>
        <p>
          You can choose not to submit the form and contact Kim through WhatsApp
          instead. To ask about information you have sent, use the contact details on
          the site.
        </p>

        <h2>Contact</h2>
        <p>
          Privacy questions can be sent to {site.email}. This contact address will be
          updated when Kim supplies a verified email.
        </p>
      </div>
    </div>
  );
}
