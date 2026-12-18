import { L } from "@/lib/i18n";
import type { z } from "zod";
import type { lesson } from "./schema";

/** Placeholder id — see isPlaceholderVideo(). CONTENT_TODO: put real YouTube ids. */
export const PLACEHOLDER_VIDEO = "XXXXXXXXXXX";

export const lessons: z.infer<typeof lesson>[] = [
  {
    title: L("[Darslik nomi 1]", "[Название урока 1]", "[Lesson title 1]"),
    youtubeId: PLACEHOLDER_VIDEO,
    duration: "[00:00]",
  },
  {
    title: L("[Darslik nomi 2]", "[Название урока 2]", "[Lesson title 2]"),
    youtubeId: PLACEHOLDER_VIDEO,
    duration: "[00:00]",
  },
];
