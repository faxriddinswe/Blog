import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      lang: z.enum(["uz", "en"]),
      /** src/assets/covers/<cover>.jpg or public/covers/<cover>.svg */
      cover: z.string(),
      medium: z.url().optional(),
    }),
  }),
};
