import { L } from "@/lib/i18n";
import type { z } from "zod";
import type { article } from "./schema";

/** CONTENT_TODO: replace placeholder titles, dates and URLs with real articles. */
export const articles: z.infer<typeof article>[] = [
  {
    title: L("[Maqola sarlavhasi 1]", "[Название статьи 1]", "[Article title 1]"),
    source: "medium",
    url: "https://medium.com/@faxriddinswe",
    date: "[Sana]",
  },
  {
    title: L("[Maqola sarlavhasi 2]", "[Название статьи 2]", "[Article title 2]"),
    source: "linkedin",
    url: "https://linkedin.com/in/faxriddinswe",
    date: "[Sana]",
  },
  {
    title: L("[Maqola sarlavhasi 3]", "[Название статьи 3]", "[Article title 3]"),
    source: "telegram",
    url: "https://t.me/faxriddinswe",
    date: "[Sana]",
  },
];
