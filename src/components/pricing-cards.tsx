import { ArrowRight, Check } from "lucide-react";
import type { PriceGroup } from "@data/pricing";
import { formatKes } from "@data/pricing";
import { Badge, ButtonLink, Card } from "@/components/ui";

export function PricingCards({
  group,
  compact = false,
}: {
  group: PriceGroup;
  compact?: boolean;
}) {
  return (
    <div className={`pricing-group${compact ? " pricing-group-compact" : ""}`}>
      <div className="pricing-group-heading">
        <div>
          <h3>{group.title}</h3>
          <p>{group.description}</p>
        </div>
      </div>
      <div className="pricing-grid">
        {group.plans.map((plan) => (
          <Card
            className={`price-card${plan.popular ? " price-card-popular" : ""}`}
            key={plan.name}
          >
            {plan.popular && <Badge variant="popular">Most popular</Badge>}
            <div className="price-card-top">
              <h4>{plan.name}</h4>
              <p>{plan.description}</p>
              <div className="price-amount">
                <span>From</span>
                <strong>KES {formatKes(plan.price)}</strong>
              </div>
            </div>
            <ul className="feature-list">
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            {plan.disclaimer && <p className="price-disclaimer">{plan.disclaimer}</p>}
            {!compact && plan.scopeNotes && plan.scopeNotes.length > 0 && (
              <details className="price-scope-details">
                <summary>Scope &amp; third-party notes</summary>
                <ul>
                  {plan.scopeNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </details>
            )}
            <ButtonLink
              className="price-action"
              variant={plan.popular ? "primary" : "secondary"}
              href={`/contact?plan=${encodeURIComponent(plan.name)}`}
            >
              Discuss {plan.name}
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </Card>
        ))}
      </div>
    </div>
  );
}
