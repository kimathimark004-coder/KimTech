import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { site } from "@data/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: site.domainConfigured,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080b0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body>
        <template
          data-design-contract
          dangerouslySetInnerHTML={{
            __html:
              "<!-- THESIS: A personal portfolio built around honest capability and verifiable work, not an agency façade or invented client grid. OWN-WORLD: Near-black canvas, compact code-window details, emerald-to-cyan actions, and amber reserved for popular pricing badges. STORY: Visitors understand what Kim builds, see real case studies when available, review transparent starting prices, and begin a scoped conversation. FIRST VIEWPORT: Sticky navigation above a two-column hero; headline, paired actions, and trust details on the left; an explicitly illustrative code preview on the right, with a quietly moving grid behind it. FORM: Persuade, following the user's supplied dark agency reference and section order while adapting it to a personal, proof-first brand; no synthetic portfolio entries or testimonials. -->",
          }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <StructuredData />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        {plausibleDomain && (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
