import { faqs } from "@data/faq";
import { SectionHeading } from "@/components/section-heading";

export function FaqList({ compact = false }: { compact?: boolean }) {
  const entries = compact ? faqs.slice(0, 5) : faqs;

  return (
    <div className="faq-layout">
      <SectionHeading
        title="Good questions, clear answers."
        description="A few things worth knowing before we get started."
      />
      <div className="faq-list">
        {entries.map((faq) => (
          <details className="faq-item" key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
