import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CodeXml, MapPin } from "lucide-react";
import { getWhatsAppUrl, site } from "@data/site";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Pricing", href: "/pricing" },
];

const startLinks = [
  { label: "Start a project", href: "/contact" },
  { label: "WhatsApp", href: getWhatsAppUrl() },
];

const socials = [
  { label: "GitHub", href: site.socials.github, icon: CodeXml },
  { label: "LinkedIn", href: site.socials.linkedin, icon: BriefcaseBusiness },
  { label: "X", href: site.socials.x, icon: ArrowUpRight },
].filter((social) => social.href);

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <Link className="brand" href="/" aria-label={`${site.name} home`}>
            <span className="brand-mark" aria-hidden="true">
              K<span>.</span>
            </span>
            <span>{site.name}</span>
          </Link>
          <p>Digital systems for people building what comes next.</p>
          <span className="location-note">
            <MapPin size={15} aria-hidden="true" />
            {site.location} · Remote-friendly
          </span>
          {socials.length > 0 && (
            <div className="social-links" aria-label="Social profiles">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="footer-link-group">
          <h2>Company</h2>
          {companyLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-link-group">
          <h2>Get started</h2>
          {startLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {item.label}
            </a>
          ))}
          {site.email.includes(".TODO") ? (
            <span className="footer-email-pending">Email address to be confirmed</span>
          ) : (
            <a href={`mailto:${site.email}`}>{site.email}</a>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} KimTech. Built with care in Nairobi.</p>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
