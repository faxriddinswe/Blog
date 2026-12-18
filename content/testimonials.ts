import { L } from "@/lib/i18n";
import type { z } from "zod";
import type { testimonial } from "./schema";

/** CONTENT_TODO: replace with real client feedback (with permission). */
export const testimonials: z.infer<typeof testimonial>[] = [
  {
    tone: "g",
    text: L("[Mijoz fikri 1]", "[Отзыв клиента 1]", "[Client feedback 1]"),
    name: "[Ism Familiya]",
    role: L("[Lavozim, kompaniya]", "[Должность, компания]", "[Role, company]"),
  },
  {
    tone: "b",
    text: L("[Mijoz fikri 2]", "[Отзыв клиента 2]", "[Client feedback 2]"),
    name: "[Ism Familiya]",
    role: L("[Lavozim, kompaniya]", "[Должность, компания]", "[Role, company]"),
  },
];
