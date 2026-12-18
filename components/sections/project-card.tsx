import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import type { project } from "@/content/schema";
import { pick } from "@/lib/i18n";

export function ProjectCard({ p }: { p: z.infer<typeof project> }) {
  const t = useTranslations("sections.projects");
  const locale = useLocale();
  return (
    <Card as="article" className="flex h-full flex-col overflow-hidden">
      <div className="border-line bg-bg relative aspect-[16/10] overflow-hidden border-b">
        <Image
          src={p.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 84vw"
          className="object-cover"
        />
        <span className="glass border-line absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs">
          {p.liveUrl ? (
            <>
              <span aria-hidden className="bg-g size-2 rounded-full" />
              {t("live")}
            </>
          ) : (
            t("github")
          )}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold tracking-tight">{p.title}</h3>
        <p className="text-mute mt-2 flex-1 text-[15px]">{pick(p.description, locale)}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((tag) => (
            <li key={tag}>
              <Chip>{tag}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {p.liveUrl && (
            <Button href={p.liveUrl} magnet={false} className="!min-h-11 !px-5">
              {t("open")} <ArrowUpRight size={16} aria-hidden />
            </Button>
          )}
          <Button
            href={p.githubUrl}
            variant="ghost"
            magnet={false}
            className="!min-h-11 !px-5"
          >
            {t("repo")} <ArrowUpRight size={16} aria-hidden />
          </Button>
        </div>
      </div>
    </Card>
  );
}
