import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  business: z.string().trim().max(120),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z.string().trim().max(40),
  message: z
    .string()
    .trim()
    .min(10, "Add a little more detail (at least 10 characters).")
    .max(3000),
  website: z.string().max(0),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
