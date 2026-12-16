import { Blocks, Gauge, Globe2, ShoppingBag, Sparkles } from "lucide-react";
import type { Service } from "@data/services";

const icons = {
  globe: Globe2,
  sparkles: Sparkles,
  blocks: Blocks,
  shopping: ShoppingBag,
  gauge: Gauge,
};

export function ServiceIcon({ name }: { name: Service["icon"] }) {
  const Icon = icons[name];
  return <Icon size={20} strokeWidth={1.7} aria-hidden="true" />;
}
