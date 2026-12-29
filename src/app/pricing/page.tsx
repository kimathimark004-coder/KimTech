import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { PricingCards } from "@/components/pricing-cards";
import { customScope, pricingClarityNotes, pricingGroups } from "@data/pricing";
import { site } from "@data/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent starting prices for websites, automations, and digital systems. All packages are priced in Kenyan shillings.",
  openGraph: {
    title: `Pricing | ${site.name}`,
    description:
      "Starting packages in KES for websites, e-commerce, customer service bots, automation workflows, and custom builds.",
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
    title: `Pricing | ${site.name}`,
    description:
      "Starting packages in KES for websites, e-commerce, customer service bots, automation workflows, and custom builds.",
  },
};

export default function PricingPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="hero-eyebrow">Pricing</p>
          <h1>Clear starting points. Scope that fits.</h1>
          <p>
            Choose a useful place to begin. We’ll confirm the details and priorities
            together before work starts.
          </p>
          <p className="budget-note">
            Your budget sets the starting point, not the ceiling.
          </p>
        </div>
      </section>

      <section className="section-block pricing-page-section">
        <div className="container">
          {pricingGroups.map((group) => (
            <PricingCards group={group} key={group.title} />
          ))}

          <div className="pricing-clarity-grid" aria-label="Commercial scope notes">
            {pricingClarityNotes.map((note) => (
              <div className="pricing-clarity-card" key={note.title}>
                <h3>{note.title}</h3>
                <p>{note.description}</p>
              </div>
            ))}
          </div>

          <div className="custom-scope-banner">
            <div>
              <h2>{customScope.title}</h2>
              <p>{customScope.description}</p>
            </div>
            <Link className="button button-primary" href="/contact">
              Request custom scope <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="pricing-footnote">
            Prices are starting points in KES. Final scope, payment milestones, and any
            third-party costs will be outlined in a written proposal.
          </p>
        </div>
      </section>

      <section className="section-block section-tinted">
        <div className="container">
          <FaqList
            grouped
            title="Pricing, process, and technical questions."
            description="Clear answers grounded in how projects are scoped, delivered, and handed over."
          />
        </div>
      </section>
    </div>
  );
}
