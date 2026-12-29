export type BusinessOutcome = {
  number: string;
  title: string;
  description: string;
};

export const businessOutcomesIntro = {
  eyebrow: "Practical impact",
  title: "Technology should make running your business easier.",
  description:
    "Good digital systems focus on everyday friction—helping customers understand your offer, keeping enquiries organized, and reducing manual back-and-forth.",
} as const;

export const businessOutcomes: BusinessOutcome[] = [
  {
    number: "01",
    title: "A credible online presence",
    description:
      "Clear, mobile-ready websites that explain what you do, show how to reach you, and represent your business professionally.",
  },
  {
    number: "02",
    title: "Less repetitive admin",
    description:
      "Structured automations that handle routine follow-ups, notifications, and data hand-offs between the tools you already use.",
  },
  {
    number: "03",
    title: "Clearer customer enquiries",
    description:
      "Guided contact forms, WhatsApp hand-offs, and simple assistants that help visitors share useful context from the first message.",
  },
  {
    number: "04",
    title: "Software shaped around your work",
    description:
      "Custom dashboards, booking flows, and internal web tools designed for your actual process instead of forcing a generic template.",
  },
  {
    number: "05",
    title: "Connected digital tools",
    description:
      "Bringing your website, payment links, email, CRM, and spreadsheets together so information stays easy to find and act on.",
  },
];
