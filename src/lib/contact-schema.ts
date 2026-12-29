import { z } from "zod";
import { pricingGroups } from "@data/pricing";
import { services } from "@data/services";

export const MAX_CONTACT_BODY_BYTES = 20_000;

export const contactFieldsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Please keep your name under 100 characters."),
  business: z
    .string()
    .trim()
    .max(120, "Please keep your business name under 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Please enter a shorter email address."),
  phone: z.string().trim().max(40, "Please enter a shorter phone number."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a little more detail (at least 10 characters).")
    .max(3000, "Please keep your message under 3,000 characters."),
});

export const contactSchema = contactFieldsSchema.extend({
  website: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactFieldsSchema> & {
  website: string;
};

const allowedServices = new Map(
  services.map((service) => [service.title.toLowerCase(), service.title]),
);

const allowedPlans = new Map(
  pricingGroups.flatMap((group) =>
    group.plans.map((plan) => [plan.name.toLowerCase(), plan.name] as const),
  ),
);

export function sanitizeContactInterest(
  service?: string,
  plan?: string,
): { kind: "service" | "plan"; value: string } | null {
  if (typeof service === "string") {
    const normalized = service.trim().toLowerCase();
    const matchedService = allowedServices.get(normalized);
    if (matchedService) {
      return { kind: "service", value: matchedService };
    }
  }

  if (typeof plan === "string") {
    const normalized = plan.trim().toLowerCase();
    const matchedPlan = allowedPlans.get(normalized);
    if (matchedPlan) {
      return { kind: "plan", value: matchedPlan };
    }
  }

  return null;
}

export function isHoneypotTriggered(body: unknown): boolean {
  return (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof (body as { website?: unknown }).website === "string" &&
    (body as { website: string }).website.trim().length > 0
  );
}
