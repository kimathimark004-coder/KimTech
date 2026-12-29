export type FaqCategoryId = "working" | "web" | "pricing" | "automation";

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
};

export type FaqGroup = {
  id: FaqCategoryId;
  title: string;
  items: FaqEntry[];
};

export const faqGroups: FaqGroup[] = [
  {
    id: "working",
    title: "Working with KimTech",
    items: [
      {
        id: "process",
        question: "How does the project development process work?",
        answer:
          "Projects move through three clear stages: Discover (confirming goals, scope, and priorities), Build (sharing progress as features are completed), and Optimize (testing, hand-off, and next steps).",
      },
      {
        id: "get-started",
        question: "How do I get started with a project?",
        answer:
          "Send a short project brief through the contact page or start a conversation on WhatsApp. You do not need a finished specification—just a summary of what you want to improve, and we will clarify the scope before work begins.",
      },
      {
        id: "custom-solution",
        question: "Can I request a custom solution?",
        answer:
          "Yes. If your needs fall outside the listed packages—such as custom workflows, internal dashboards, or blockchain integrations—share your goals and I will confirm whether it is a good fit and prepare a custom scope.",
      },
      {
        id: "outside-kenya",
        question: "Do you work with clients outside Kenya?",
        answer:
          "Yes. KimTech is based in Nairobi, Kenya and works remotely with businesses elsewhere. Communication, project proposals, and payment arrangements are confirmed in writing before work starts.",
      },
    ],
  },
  {
    id: "web",
    title: "Web development",
    items: [
      {
        id: "timeline",
        question: "How long does it take to develop a website?",
        answer:
          "Timelines depend on page count, ready content, revisions, and any integrations required. After our initial conversation, you will receive a proposed schedule with clear milestones before work begins.",
      },
      {
        id: "domain-hosting",
        question: "Do you provide domain registration and hosting?",
        answer:
          "I can help recommend and configure a suitable domain and hosting setup during planning. Ongoing third-party domain and hosting charges stay billed directly to your own accounts so you retain control.",
      },
      {
        id: "mobile-friendly",
        question: "Will my website work on mobile devices?",
        answer:
          "Yes. Websites are built mobile-first and checked across phone and desktop screen sizes so layouts, navigation, and forms stay readable and usable on common devices.",
      },
      {
        id: "update-content",
        question: "Can I update my website after launch?",
        answer:
          "Packages that include a blog or CMS setup allow you to manage routine content yourself. If you prefer code-based updates, editing options and hand-off instructions are agreed during planning.",
      },
      {
        id: "maintenance",
        question: "Do you provide ongoing maintenance?",
        answer:
          "Each package includes the post-launch support window listed on the Pricing page. Ongoing maintenance, updates, or new features beyond that period can be scoped separately when needed.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and payments",
    items: [
      {
        id: "package-inclusions",
        question: "What is included in each package?",
        answer:
          "Each package card on the Pricing page lists its core deliverables, revision rounds, and included support period. Prices are starting points in KES; final deliverables and payment milestones are confirmed in a written proposal.",
      },
      {
        id: "third-party-costs",
        question: "Are hosting and third-party subscriptions included?",
        answer:
          "No. Third-party costs such as domains, hosting, email/SMS services, CRM subscriptions, exchange fees, and payment transaction fees are paid directly to those providers.",
      },
      {
        id: "mpesa-cards",
        question: "Are M-Pesa and card payment integrations available?",
        answer:
          "Yes. Growth includes WhatsApp and M-Pesa payment links, and Scale covers M-Pesa and card payment integration using supported payment providers. Merchant accounts and transaction fees remain the client’s responsibility.",
      },
      {
        id: "extra-scope",
        question: "What happens when a project requires additional functionality?",
        answer:
          "Each package includes its stated revision rounds. New features, extra pages, or custom integrations outside the agreed scope are discussed and quoted in writing before any extra work proceeds.",
      },
      {
        id: "ownership",
        question: "Who owns the code after launch?",
        answer:
          "Ownership and hand-off terms are documented in the project agreement. Once the agreed payments are complete, delivered project code and assets are handed over to your accounts, subject to third-party licences.",
      },
    ],
  },
  {
    id: "automation",
    title: "Automation and AI",
    items: [
      {
        id: "what-processes",
        question: "What kinds of business processes can be automated?",
        answer:
          "Common starting points include routing website or WhatsApp enquiries, sending follow-up alerts, syncing leads to spreadsheets or CRMs, and triggering routine internal notifications.",
      },
      {
        id: "ai-assistants",
        question: "Can you integrate AI-powered assistants?",
        answer:
          "Yes. Assistants can answer common questions from an approved knowledge base, collect enquiry details, and hand conversations over to a person when human judgement is needed.",
      },
      {
        id: "existing-systems",
        question: "Can automation solutions work with existing business systems?",
        answer:
          "Where your current tools expose APIs or webhooks, automations can connect them using workflows like n8n or custom integrations. Compatibility is verified during discovery before you commit.",
      },
    ],
  },
];

export const faqs: FaqEntry[] = faqGroups.flatMap((group) => group.items);

export function getFaqGroups(categories?: FaqCategoryId[]): FaqGroup[] {
  if (!categories || categories.length === 0) return faqGroups;
  return faqGroups.filter((group) => categories.includes(group.id));
}
