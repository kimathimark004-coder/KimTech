"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { getFaqGroups, type FaqCategoryId } from "@data/faq";
import { SectionHeading } from "@/components/section-heading";

export function FaqList({
  compact = false,
  categories,
  grouped = false,
  title = "Good questions, clear answers.",
  description = "A few things worth knowing before we get started.",
}: {
  compact?: boolean;
  categories?: FaqCategoryId[];
  grouped?: boolean;
  title?: string;
  description?: string;
}) {
  const groups = getFaqGroups(categories);
  const [openId, setOpenId] = useState<string | null>(groups[0]?.items[0]?.id ?? null);

  function toggleItem(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  if (grouped) {
    return (
      <div className="faq-grouped">
        <SectionHeading title={title} description={description} />
        <div className="faq-group-stack">
          {groups.map((group) => (
            <section
              className="faq-group"
              aria-labelledby={`faq-group-${group.id}`}
              key={group.id}
            >
              <h3 className="faq-group-title" id={`faq-group-${group.id}`}>
                {group.title}
              </h3>
              <div className="faq-list">
                {group.items.map((faq) => {
                  const isOpen = openId === faq.id;
                  const panelId = `faq-panel-${faq.id}`;
                  const triggerId = `faq-trigger-${faq.id}`;
                  return (
                    <div
                      className={`faq-accordion-item${isOpen ? " is-open" : ""}`}
                      key={faq.id}
                    >
                      <button
                        id={triggerId}
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(faq.id)}
                      >
                        <span>{faq.question}</span>
                        <Plus size={18} className="faq-chevron" aria-hidden="true" />
                      </button>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="faq-panel"
                        hidden={!isOpen}
                      >
                        <div className="faq-panel-inner">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  const entries = compact
    ? [
        groups[0]?.items[0],
        groups[1]?.items[0],
        groups[2]?.items[0],
        groups[1]?.items[1],
        groups[2]?.items[4],
      ].filter((item): item is NonNullable<typeof item> => Boolean(item))
    : groups.flatMap((group) => group.items);

  return (
    <div className="faq-layout">
      <SectionHeading title={title} description={description} />
      <div className="faq-list">
        {entries.map((faq) => {
          const isOpen = openId === faq.id;
          const panelId = `faq-panel-${faq.id}`;
          const triggerId = `faq-trigger-${faq.id}`;
          return (
            <div
              className={`faq-accordion-item${isOpen ? " is-open" : ""}`}
              key={faq.id}
            >
              <button
                id={triggerId}
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(faq.id)}
              >
                <span>{faq.question}</span>
                <Plus size={18} className="faq-chevron" aria-hidden="true" />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="faq-panel"
                hidden={!isOpen}
              >
                <div className="faq-panel-inner">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
