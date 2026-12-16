const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const vercelUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "";

export const site = {
  name: "KimTech",
  owner: "Kim",
  tagline: "I build systems that grow businesses.",
  description:
    "Websites, automations, blockchain integrations, and digital systems built for clarity, performance, and long-term growth.",
  location: "Nairobi, Kenya",
  availability: "Available for new projects",
  responseTime: "Within 1 business day",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "techkimsolutions.ke@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "254700276610",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "",
  url: configuredSiteUrl || vercelUrl || "https://kimtech.example",
  domainConfigured: Boolean(configuredSiteUrl),
  socials: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    x: process.env.NEXT_PUBLIC_X_URL ?? "",
  },
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
] as const;

export function getWhatsAppUrl(message = "Hi Kim, I'd like to discuss a project.") {
  const number = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
