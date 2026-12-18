"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { z } from "zod";
import type { project } from "@/content/schema";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

const FILTERS = ["all", "web", "ai", "bot", "system"] as const;
type Filter = (typeof FILTERS)[number];
const labelKey = {
  all: "fAll",
  web: "fWeb",
  ai: "fAi",
  bot: "fBot",
  system: "fSystem",
} as const;

export function ProjectsExplorer({ items }: { items: z.infer<typeof project>[] }) {
  const t = useTranslations("sections.projects");
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? items : items.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors",
              filter === f ? "border-g bg-g text-onG" : "border-line hover:border-g",
            )}
          >
            {t(labelKey[f])}
          </button>
        ))}
      </div>
      {shown.length ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.slug}>
              <ProjectCard p={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-mute py-16 text-center">{t("empty")}</p>
      )}
    </div>
  );
}
