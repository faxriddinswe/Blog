import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  /** One file per language: uz/<slug>.md and en/<slug>.md share a slug. */
  blog: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      /** src/assets/covers/<cover>.jpg or public/covers/<cover>.svg */
      cover: z.string(),
      /** Blog section; names are in src/lib/posts.ts */
      category: z.enum(["code", "growth", "thoughts"]),
    }),
  }),
};
