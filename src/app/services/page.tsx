import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/service-icon";
import { services } from "@data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, automation, e-commerce, blockchain integration, and ongoing optimization for businesses.",
};

export default function ServicesPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="hero-eyebrow">Services</p>
          <h1>Digital work with a clear purpose.</h1>
          <p>
            Choose the support you need today. We’ll shape the right scope together
            before anything is built.
          </p>
        </div>
      </section>
      <section className="section-block">
        <div className="container">
          <div className="service-detail-list">
            {services.map((service, index) => (
              <article className="service-detail" id={service.icon} key={service.title}>
                <div className="service-detail-number">0{index + 1}</div>
                <div className="service-detail-icon">
                  <ServiceIcon name={service.icon} />
                </div>
                <div className="service-detail-copy">
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <ul>
                    {service.details.map((detail) => (
                      <li key={detail}>
                        <Check size={16} aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  className="button button-secondary"
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                >
                  Discuss this service <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-band-section">
        <div className="container cta-band">
          <div>
            <h2>Not sure where to start?</h2>
            <p>Tell me what you’re trying to improve. We’ll work it out together.</p>
          </div>
          <Link className="button button-primary" href="/contact">
            Start a conversation <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
