import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Code2,
  Compass,
  MapPin,
  MessageCircle,
  Workflow,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FaqList } from "@/components/faq-list";
import { PricingCards } from "@/components/pricing-cards";
import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section-heading";
import { ServiceIcon } from "@/components/service-icon";
import { Badge, ButtonLink, Card, Container, Reveal, Section } from "@/components/ui";
import { customScope, pricingGroups } from "@data/pricing";
import { services } from "@data/services";
import { getWhatsAppUrl, site } from "@data/site";
import { technologyGroups, technologyMarquee } from "@data/stack";
import { testimonials } from "@data/testimonials";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "KimTech — Digital systems for growing businesses",
  description:
    "I build websites, automations, and digital systems that help businesses move forward. Based in Nairobi, Kenya and working remotely.",
};

const reasons = [
  {
    title: "Performance-led builds",
    description:
      "Fast, accessible foundations help people find what they need and keep your site working across devices.",
    icon: Code2,
  },
  {
    title: "Structured execution",
    description:
      "Clear milestones and a documented scope make progress visible from the first conversation to launch.",
    icon: Workflow,
  },
  {
    title: "Business-first thinking",
    description:
      "Every technical choice should connect back to the people your business serves and the outcome you need.",
    icon: Compass,
  },
  {
    title: "Clear collaboration",
    description:
      "You get direct communication, thoughtful trade-offs, and a practical hand-off when the work is done.",
    icon: MessageCircle,
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We map your goals, users, constraints, and must-haves before deciding what to build.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "I turn the agreed plan into a working product, sharing progress and decisions as we go.",
  },
  {
    number: "03",
    title: "Optimize",
    description:
      "We test the details, prepare the hand-off, and make sure you know what comes next.",
  },
];

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <>
      <section className="hero-section">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <Container className="hero-layout">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Your next digital partner
            </p>
            <h1>
              I build systems that <span className="hero-phrase">grow businesses.</span>
            </h1>
            <p className="hero-description">
              Websites, automations, blockchain integrations, and digital infrastructure
              built for clarity, performance, and long-term growth.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/contact">
                Get started <ArrowRight size={17} aria-hidden="true" />
              </ButtonLink>
              <Link className="button button-secondary" href="/projects">
                View projects <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="trust-chips" aria-label="Availability and location">
              <span>
                <MapPin size={14} aria-hidden="true" /> Based in Nairobi
              </span>
              <span>
                <span className="status-dot" aria-hidden="true" />
                {site.availability}
              </span>
              <span>
                <Clock3 size={14} aria-hidden="true" />
                {site.responseTime}
              </span>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Illustrative code preview of a business workflow"
          >
            <div className="code-window">
              <div className="code-window-bar">
                <span className="window-lights" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="window-label">growth-system.ts</span>
                <span className="window-state">
                  <span className="status-dot" aria-hidden="true" /> ready
                </span>
              </div>
              <div className="code-body">
                <div className="code-line">
                  <span className="line-number">01</span>
                  <span>
                    <b>const</b> business = <em>new</em> Business();
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-number">02</span>
                  <span className="code-muted">{"// find the right next step"}</span>
                </div>
                <div className="code-line">
                  <span className="line-number">03</span>
                  <span>business.define({`{`}</span>
                </div>
                <div className="code-line code-indent">
                  <span className="line-number">04</span>
                  <span>
                    <i>goal</i>: <strong>&quot;grow with clarity&quot;</strong>,
                  </span>
                </div>
                <div className="code-line code-indent">
                  <span className="line-number">05</span>
                  <span>
                    <i>systems</i>: [<strong>&quot;web&quot;</strong>,{" "}
                    <strong>&quot;automation&quot;</strong>],
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-number">06</span>
                  <span>{`});`}</span>
                </div>
                <div className="code-line">
                  <span className="line-number">07</span>
                  <span>
                    <b>await</b> business.build();
                  </span>
                </div>
                <div className="code-result">
                  <span className="result-check">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  <span>Made for people, ready to grow.</span>
                  <span className="result-cursor" aria-hidden="true" />
                </div>
              </div>
              <div className="code-window-caption">
                <span>Illustrative workflow preview</span>
                <span>KimTech / Nairobi</span>
              </div>
            </div>
            <div className="orbit-note orbit-note-top">
              <span className="orbit-note-icon">
                <Code2 size={16} aria-hidden="true" />
              </span>
              Built around your goals
            </div>
            <div className="orbit-note orbit-note-bottom">
              <span className="orbit-note-icon">
                <Workflow size={16} aria-hidden="true" />
              </span>
              Practical systems, not noise
            </div>
          </div>
        </Container>
        <a className="hero-scroll" href="#services">
          <span>Explore the work</span>
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </section>

      <section className="tech-marquee-section" aria-label="Technology toolkit">
        <div className="container">
          <p className="marquee-label">Tools for thoughtful digital work</p>
        </div>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="marquee-set" key={copy}>
              {technologyMarquee.map((tool) => (
                <span className="marquee-item" key={`${copy}-${tool}`}>
                  <span className="marquee-mark" />
                  {tool}
                </span>
              ))}
            </div>
          ))}
        </div>
        <span className="sr-only">{technologyMarquee.join(", ")}</span>
      </section>

      <section className="section-block" id="services">
        <div className="container">
          <div className="section-intro-row">
            <SectionHeading
              title="Core services for business growth."
              description="From a strong first website to the systems that keep your work moving."
            />
            <Link className="text-link intro-link" href="/services">
              Explore all services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <Card className="service-card" key={service.title}>
                <div className="service-card-top">
                  <span className="service-icon">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="card-index">0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-details">
                  {service.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <Link
                  className="text-link"
                  href={`/services#${service.icon}`}
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn more <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-tinted" id="projects">
        <div className="container">
          <div className="section-intro-row">
            <SectionHeading
              title="Work should speak for itself."
              description="Real projects, clear decisions, and outcomes that matter. Case studies will be added as work is completed."
            />
            {projects.length > 0 && (
              <Link className="text-link intro-link" href="/projects">
                Browse all projects <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
          <ProjectGrid
            projects={projects.filter((project) => project.featured)}
            featuredOnly
            emptyTitle={
              projects.length
                ? "No featured case studies yet."
                : "Case studies are on the way."
            }
            emptyDescription={
              projects.length
                ? "The portfolio will highlight selected work here as case studies are prepared."
                : "Want to be one of them? Let’s plan a real project worth sharing."
            }
          />
        </div>
      </section>

      <section className="section-block" id="approach">
        <div className="container">
          <div className="section-intro-row">
            <SectionHeading
              title="Why work with Kim?"
              description="Good technology earns its place by making the work clearer, simpler, or more useful."
            />
          </div>
          <div className="reasons-grid">
            {reasons.map(({ title, description, icon: Icon }) => (
              <Card className="reason-card" key={title}>
                <span className="reason-icon">
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Section className="section-tinted" id="process">
        <div className="container">
          <SectionHeading
            title="A clear path from idea to launch."
            description="The details vary by project. The collaboration stays transparent."
          />
          <Reveal className="process-grid">
            {processSteps.map((step) => (
              <article className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </Section>

      <section className="section-block" id="toolkit">
        <div className="container">
          <div className="section-intro-row">
            <SectionHeading
              title="Tools behind the work."
              description="A flexible toolkit selected to fit the problem, not the trend."
            />
          </div>
          <div className="stack-grid">
            {technologyGroups.map((group) => (
              <Card className="stack-card" key={group.title}>
                <div className="stack-card-heading">
                  <h3>{group.title}</h3>
                  <Code2 size={16} aria-hidden="true" />
                </div>
                <div className="chip-row">
                  {group.tools.map((tool) => (
                    <Badge key={tool}>{tool}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section-block section-tinted" id="testimonials">
          <div className="container">
            <SectionHeading title="Kind words from collaborators." />
            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <figure className="testimonial-card" key={testimonial.name}>
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <figcaption>
                    <strong>{testimonial.name}</strong>
                    <span>
                      {testimonial.role}, {testimonial.organization}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-block section-tinted" id="pricing">
        <div className="container">
          <div className="pricing-intro">
            <SectionHeading
              title="Transparent starting points."
              description="Every project is different. These packages make the first conversation easier."
            />
            <p className="budget-note">
              Your budget sets the starting point, not the ceiling.
            </p>
          </div>
          {pricingGroups.map((group) => (
            <PricingCards group={group} key={group.title} compact />
          ))}
          <div className="custom-scope-banner">
            <div>
              <h3>{customScope.title}</h3>
              <p>{customScope.description}</p>
            </div>
            <Link className="button button-secondary" href="/contact">
              Request custom scope <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="pricing-footnote">
            Prices are starting points in KES. Final scope and payment milestones are
            confirmed in a written proposal.
          </p>
        </div>
      </section>

      <section className="section-block" id="faq">
        <div className="container">
          <FaqList compact />
        </div>
      </section>

      <section className="section-block about-preview" id="about">
        <div className="container about-layout">
          <div className="about-visual" aria-hidden="true">
            <div className="about-initial">K</div>
            <div className="about-visual-caption">
              <span className="status-dot" />
              Building from Nairobi
            </div>
          </div>
          <div className="about-copy">
            <p className="hero-eyebrow">A little about me</p>
            <h2>
              Thoughtful engineering.{" "}
              <em className="editorial-accent">Practical outcomes.</em>
            </h2>
            <p>
              I’m Kim, a developer based in Nairobi. I work with businesses to shape
              useful digital products—from clear, dependable websites to automations and
              connected systems.
            </p>
            <p>
              I care about understanding the problem before choosing the tools, keeping
              communication direct, and leaving teams with work they can confidently
              use.
            </p>
            <Link className="text-link" href="/about">
              More about Kim <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block contact-section" id="contact">
        <div className="container contact-layout">
          <div className="contact-copy">
            <p className="hero-eyebrow">Start a conversation</p>
            <h2>Tell me what you’re building.</h2>
            <p>
              Share the goal, the challenge, or even the early idea. I’ll get back to
              you within one business day.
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
                  <small>Usually the quickest way to reach me</small>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              {site.email.includes(".TODO") ? (
                <div className="shortcut-card shortcut-card-static">
                  <span className="shortcut-icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Email</strong>
                    <small>Contact address to be confirmed</small>
                  </span>
                </div>
              ) : (
                <a className="shortcut-card" href={`mailto:${site.email}`}>
                  <span className="shortcut-icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Email</strong>
                    <small>{site.email}</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="expectations-box">
              <h3>What to expect</h3>
              <ul>
                <li>A response within one business day</li>
                <li>A short call or message to understand the goal</li>
                <li>A clear proposed scope before work begins</li>
              </ul>
            </div>
          </div>
          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="form-step">01 / 01</span>
              <h3>Project brief</h3>
              <p>A few details help me prepare for our first conversation.</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
