import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowDownToLine, ArrowRight, MapPin } from "lucide-react";
import { site } from "@data/site";

export const metadata: Metadata = {
  title: "About Kim",
  description:
    "Learn about KimTech, Kim's practical approach to building websites and systems for businesses in Nairobi and beyond.",
};

export default function AboutPage() {
  const resumeAvailable = existsSync(path.join(process.cwd(), "public", "kim-cv.pdf"));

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
          <div
            className="about-visual about-visual-large"
            aria-label="KimTech portrait placeholder"
          >
            <div className="about-initial">K</div>
            <div className="about-visual-caption">
              <MapPin size={15} aria-hidden="true" />
              {site.location} · Remote-friendly
            </div>
          </div>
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
