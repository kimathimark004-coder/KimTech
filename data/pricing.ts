export type PricePlan = {
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  disclaimer?: string;
};

export type PriceGroup = {
  title: string;
  description: string;
  plans: PricePlan[];
};

export const pricingGroups: PriceGroup[] = [
  {
    title: "Websites",
    description: "A clear starting point for your next web presence.",
    plans: [
      {
        name: "Launch",
        price: 25000,
        description: "For new businesses getting online.",
        features: [
          "5-page responsive site (Home, About, Services, Blog or CMS, Contact)",
          "Mobile-first design",
          "Contact form setup",
          "Basic SEO and metadata",
          "Social links and security setup",
          "1 month post-launch support",
          "2 revision rounds",
        ],
      },
      {
        name: "Growth",
        price: 45000,
        description: "For a business ready to grow its digital reach.",
        popular: true,
        features: [
          "Everything in Launch",
          "Up to 10 pages",
          "Blog or CMS integration",
          "WhatsApp and M-Pesa payment links",
          "Advanced SEO and analytics",
          "Marketing tool integrations",
          "Enhanced security",
          "2 months post-launch support",
          "3 revision rounds",
        ],
      },
      {
        name: "Scale",
        price: 70000,
        description: "For teams ready for a complete commerce experience.",
        features: [
          "Everything in Growth",
          "E-commerce for up to 200 products",
          "M-Pesa and card payment integration",
          "CRM integration and admin dashboard",
          "Marketing automation",
          "Premium security and backups",
          "3 months priority support",
          "3 revision rounds",
        ],
      },
    ],
  },
  {
    title: "Systems, Bots & Blockchain",
    description: "Purpose-built tools for customer service and operations.",
    plans: [
      {
        name: "Customer Service Bot",
        price: 30000,
        description: "For teams looking to respond more consistently.",
        features: [
          "Website chat assistant",
          "WhatsApp integration",
          "Lead capture and routing",
          "FAQ and knowledge-base setup",
          "Smart escalation rules",
          "1 month support",
          "2 revision rounds",
        ],
      },
      {
        name: "Automation Bot",
        price: 45000,
        description: "For repetitive workflows across your tools.",
        popular: true,
        features: [
          "Workflow automation design",
          "Multi-platform integrations with n8n or custom code",
          "Trigger-based logic",
          "Reporting and alerts",
          "2 months support",
          "3 revision rounds",
        ],
      },
      {
        name: "Trading Bot",
        price: 70000,
        description: "Custom software for a defined trading workflow.",
        features: [
          "Custom strategy implementation",
          "Exchange API integration",
          "Real-time monitoring",
          "Risk-management logic",
          "Performance dashboard",
          "2 months support",
        ],
        disclaimer:
          "Software development only. No profit guarantees. Trading carries risk.",
      },
    ],
  },
];

export const customScope = {
  title: "A different scope in mind?",
  description:
    "Smart contracts, DeFi integrations, on-chain automation, and other custom work are scoped around your goals.",
};

export function formatKes(amount: number) {
  return new Intl.NumberFormat("en-KE").format(amount);
}
