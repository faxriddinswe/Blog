import { L } from "@/lib/i18n";
import type { z } from "zod";
import type { project } from "./schema";

/**
 * CONTENT_TODO: verify githubUrl values, replace cover images with real screenshots,
 * add the remaining projects (set `featured: true` for 3–6 of them).
 */
export const projects: z.infer<typeof project>[] = [
  {
    slug: "blogen",
    title: "Blogen",
    description: L(
      "Telegram kanal eksportini statik maqolalar saytiga aylantiruvchi vosita.",
      "Инструмент, который превращает экспорт Telegram-канала в статический сайт со статьями.",
      "A tool that turns a Telegram channel export into a static articles website.",
    ),
    tags: ["Python", "Telegram", "Static site"],
    category: "system",
    image: "/images/projects/blogen.png",
    githubUrl: "https://github.com/faxriddinswe/Blogen",
    featured: true,
  },
  {
    slug: "helpernote",
    title: "HelperNote",
    description: L(
      "1-kurs talabalari uchun yo'l xaritasi: nimadan boshlash va qaysi yo'nalishda o'sish kerakligini ko'rsatadi.",
      "Дорожная карта для студентов первого курса: с чего начать и в каком направлении расти.",
      "A roadmap for first-year students: where to start and which direction to grow in.",
    ),
    tags: ["Next.js", "TypeScript", "Vercel"],
    category: "web",
    image: "/images/projects/helpernote.png",
    liveUrl: "https://helpernote.vercel.app",
    githubUrl: "https://github.com/faxriddinswe/HelperNote",
    featured: true,
  },
];
