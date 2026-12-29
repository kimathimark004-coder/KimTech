import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowDownToLine, ArrowRight, MapPin } from "lucide-react";
import { Logo } from "@/components/logo";
import { site } from "@data/site";

export const metadata: Metadata = {
  title: "About Kim",
  description:
    "Learn about KimTech, Kim’s practical approach to building websites and systems for businesses in Nairobi and beyond.",
  openGraph: {
    title: `About Kim | ${site.name}`,
    description:
      "Nairobi-based developer building clear, dependable websites, automations, and digital systems for businesses.",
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
    title: `About Kim | ${site.name}`,
    description:
      "Nairobi-based developer building clear, dependable websites, automations, and digital systems for businesses.",
  },
};

function findPortraitPath(): string | null {
  const candidates = [
    "kim-portrait.webp",
    "kim-portrait.jpg",
    "kim-portrait.jpeg",
    "kim-portrait.png",
  ];
  for (const filename of candidates) {
    if (existsSync(path.join(process.cwd(), "public", filename))) {
      return `/${filename}`;
    }
  }
  return null;
}

export default function AboutPage() {
  const resumeAvailable = existsSync(path.join(process.cwd(), "public", "kim-cv.pdf"));
  const portraitSrc = findPortraitPath();

  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="hero-eyebrow">About</p>
          <h1>Good work starts with understanding the problem.</h1>
          <p>
            I’m Kim, a developer based in Nairobi, Kenya. I work remotely with people
            who want to make their digital tools more useful.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container about-page-layout">
          <figure
            className={`about-visual about-visual-large${portraitSrc ? " has-portrait" : " is-brand-frame"}`}
          >
            {portraitSrc ? (
              <Image
                src={portraitSrc}
                alt="Portrait of Kim, founder of KimTech"
                fill
                priority
                sizes="(max-width: 820px) 100vw, 420px"
                className="about-portrait-image"
              />
            ) : (
              <div className="about-brand-stage" aria-hidden="true">
                <div className="about-brand-grid" />
                <div className="about-brand-mark-wrap">
                  <Logo variant="mark-only" className="about-brand-mark" />
                  <span className="about-brand-label">KimTech · Studio</span>
                </div>
              </div>
            )}
            <figcaption className="about-visual-caption">
              <MapPin size={15} aria-hidden="true" />
              <span>Kim · {site.location} · Remote-friendly</span>
            </figcaption>
          </figure>

          <div className="about-page-copy">
            <h2>Practical technology, built with care.</h2>
            <p>
              I’m interested in the places where a good digital experience meets a real
              business need. That might be a focused website, a workflow that gives a
              team time back, or a connected system that makes a service easier to use.
            </p>
            <p>
              My approach is to listen first, make the scope clear, and choose
              technology that fits. I keep the work collaborative and aim to leave
              behind something understandable, dependable, and ready to grow.
            </p>
            <p>
              KimTech is growing alongside the work. Project case studies and verified
              client feedback will appear here as they become available.
            </p>
            <div className="about-values">
              <div>
                <strong>Clarity</strong>
                <span>Make the next decision easier.</span>
              </div>
              <div>
                <strong>Care</strong>
                <span>Build for the people who will use it.</span>
              </div>
              <div>
                <strong>Ownership</strong>
                <span>Leave teams with a confident hand-off.</span>
              </div>
            </div>
            {resumeAvailable && (
              <a className="button button-secondary" href="/kim-cv.pdf" download>
                Download CV <ArrowDownToLine size={16} aria-hidden="true" />
              </a>
            )}
            <Link className="text-link" href="/contact">
              Talk about a project <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
