import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <div className="container not-found-content">
        <Logo variant="mark-only" className="not-found-logo" />
        <span className="not-found-code">404</span>
        <h1>That page isn’t here.</h1>
        <p>The link may be out of date, or the page may have moved.</p>
        <div className="not-found-actions">
          <Link className="button button-primary" href="/">
            <ArrowLeft size={16} aria-hidden="true" /> Back home
          </Link>
          <Link className="text-link" href="/projects">
            Browse projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
