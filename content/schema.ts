import { z } from "zod";

export const localized = z.object({
  uz: z.string().min(1),
  ru: z.string().min(1),
  en: z.string().min(1),
});

const tone = z.enum(["g", "b", "r", "y"]);
export type Tone = z.infer<typeof tone>;

export const skillCategory = z.object({
  id: z.string(),
  tone,
  icon: z.string(),
  wide: z.boolean().optional(),
  title: localized,
  items: z.array(z.object({ name: z.string(), icon: z.string() })).min(1),
});

export const project = z.object({
  slug: z.string(),
  title: z.string(),
  description: localized,
  tags: z.array(z.string()).min(1),
  category: z.enum(["web", "ai", "bot", "system"]),
  image: z.string().startsWith("/images/"),
  liveUrl: z.url().optional(),
  githubUrl: z.url(),
  featured: z.boolean(),
});

export const service = z.object({
  id: z.string(),
  tone,
  icon: z.string(),
  title: localized,
  description: localized,
});

export const article = z.object({
  title: localized,
  source: z.enum(["medium", "linkedin", "telegram"]),
  url: z.url(),
  date: z.string(), // ISO date, or a "[Sana]" placeholder
});

export const lesson = z.object({
  title: localized,
  youtubeId: z.string().regex(/^[\w-]{11}$/),
  duration: z.string(),
});

export const certificate = z.object({
  title: localized,
  issuer: z.string(),
  year: z.string(),
  image: z.string().startsWith("/images/"),
  verifyUrl: z.url().optional(),
});

export const testimonial = z.object({
  tone,
  text: localized,
  name: z.string(),
  role: localized,
});

export const about = z.object({
  paragraphs: z.array(localized).length(2),
  facts: z.object({
    location: localized,
    education: localized,
    experience: localized,
    languages: localized,
  }),
  journey: z.array(z.object({ tone, year: z.string(), text: localized })).length(4),
});
