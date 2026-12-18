import { z } from "zod";
import { isValidUzPhone } from "./phone";

export const NEEDS = [
  "landing",
  "website",
  "system",
  "crm",
  "bot",
  "ai",
  "other",
] as const;
export type Need = (typeof NEEDS)[number];

/** Error messages are translation keys resolved in the UI (errName, errPhone, errMessage). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "errName").max(80, "errName"),
  phone: z.string().refine(isValidUzPhone, "errPhone"),
  need: z.enum(NEEDS).optional(),
  message: z.string().trim().max(1500, "errMessage").optional().default(""),
  // honeypot — real users never fill this in
  website: z.string().max(0).optional().default(""),
  locale: z.enum(["uz", "ru", "en"]).default("uz"),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
