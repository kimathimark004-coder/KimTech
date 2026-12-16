import type { Metadata } from "next";
import { site } from "@data/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the KimTech portfolio website.",
};

export default function TermsPage() {
  return (
    <div className="page-shell legal-page">
      <div className="container legal-content">
        <p className="hero-eyebrow">Terms</p>
        <h1>Using this website.</h1>
        <p className="legal-updated">Last updated: December 2026</p>

        <h2>Website content</h2>
        <p>
          This website shares information about KimTech services, pricing starting
          points, and published project case studies. Content is provided for general
          information and may change as the portfolio develops.
        </p>

        <h2>Project proposals</h2>
        <p>
          Website pricing is indicative and does not by itself create a contract.
          Deliverables, timelines, payment milestones, ownership, support, and
          third-party costs are agreed in a separate written proposal before project
          work begins.
        </p>

        <h2>Third-party services</h2>
        <p>
          Projects may rely on third-party tools, platforms, or services. Their terms,
          fees, availability, and licences are governed by their own providers. Any such
          dependencies should be documented in the project scope.
        </p>

        <h2>Trading software</h2>
        <p>
          Any trading bot work is software development only. No profit is guaranteed.
          Trading carries risk; users are responsible for evaluating strategies and
          financial decisions.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to {site.email}. Project services are
          subject to the separate written agreement for each engagement.
        </p>
      </div>
    </div>
  );
}
