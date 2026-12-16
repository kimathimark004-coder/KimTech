export type Service = {
  title: string;
  description: string;
  details: string[];
  icon: "globe" | "sparkles" | "blocks" | "shopping" | "gauge";
};

export const services: Service[] = [
  {
    title: "Website Design & Development",
    description:
      "Fast, accessible websites that make it easier for the right people to understand and choose your business.",
    details: ["Responsive design", "SEO-ready foundations", "Content you can update"],
    icon: "globe",
  },
  {
    title: "AI Agents & Automation",
    description:
      "Thoughtful workflows and assistants that reduce repetitive work without making your operations harder to manage.",
    details: ["Workflow mapping", "Tool integrations", "Human hand-off paths"],
    icon: "sparkles",
  },
  {
    title: "Web3 & Blockchain Integration",
    description:
      "Practical blockchain features and integrations designed around a clear user need and a well-defined scope.",
    details: [
      "Smart contract interfaces",
      "On-chain integrations",
      "Wallet experiences",
    ],
    icon: "blocks",
  },
  {
    title: "E-commerce Development",
    description:
      "Product experiences and checkout flows that help customers browse, pay, and get support with confidence.",
    details: ["Product catalogues", "Payment integrations", "Order workflows"],
    icon: "shopping",
  },
  {
    title: "Optimization & Support",
    description:
      "Ongoing improvements to reliability, accessibility, speed, and the everyday experience of your digital tools.",
    details: ["Performance reviews", "Security upkeep", "Post-launch support"],
    icon: "gauge",
  },
];
