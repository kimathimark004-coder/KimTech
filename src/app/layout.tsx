import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { ClientEnhancements } from "@/components/client-enhancements";
import { brandColors } from "@/lib/brand";
import { instrumentSerif, jetBrainsMono, outfit, plusJakartaSans } from "@/lib/fonts";
import { site } from "@data/site";
import { ThemeProvider } from "next-themes";
import "lenis/dist/lenis.css";
import "./globals.css";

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
  themeColor: brandColors.page,
  colorScheme: "light dark",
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
      className={`${outfit.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
          enableSystem
        >
          <ClientEnhancements>
            <template
              data-design-contract
              dangerouslySetInnerHTML={{
                __html:
                  "<!-- THESIS: A personal portfolio built around honest capability and verifiable work, not an agency façade or invented client grid. OWN-WORLD: Near-black or warm-cream canvas, compact code-window details, emerald-to-cyan actions and featured pricing borders, amber reserved for popular pricing badges, and one slow-breathing hero glow over a fine grain texture. STORY: Visitors understand what Kim builds, see real case studies when available, review transparent starting prices, and begin a scoped conversation. FIRST VIEWPORT: Sticky, scroll-aware navigation above a two-column hero; headline, paired actions, and trust details on the left; an explicitly illustrative code preview on the right. MOTION: A slow tool marquee that pauses on hover and goes static for reduced motion; restrained hover lifts on fine pointers, Lenis only for non-reduced desktop scrolling, and native touch scrolling. THEMES: Light, dark, and system use shared semantic tokens while preserving component hierarchy and contrast. FORM: Persuade, following the user's supplied dark agency reference and section order while adapting it to a personal, proof-first brand; no synthetic portfolio entries or testimonials. -->",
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
          </ClientEnhancements>
        </ThemeProvider>
      </body>
    </html>
  );
}
