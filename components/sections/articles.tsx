import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Chip } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { articles } from "@/content/articles";
import { pick } from "@/lib/i18n";

const tones = { medium: "g", linkedin: "b", telegram: "y" } as const;

function formatDate(value: string, locale: string) {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : new Intl.DateTimeFormat(locale === "uz" ? "uz-UZ" : locale, {
        dateStyle: "medium",
      }).format(d);
}

export function Articles() {
  const t = useTranslations("sections.articles");
  const tc = useTranslations("common");
  const locale = useLocale();
  return (
    <section id="articles" aria-labelledby="articles-title" className="section-y">
      <div className="container-x">
        <SectionHeader
          index="05"
          label={t("label")}
          a={t("a")}
          o={t("o")}
          b={t("b")}
          sub={t("sub")}
          id="articles-title"
        />
        <ul className="divide-line border-line divide-y border-y">
          {articles.map((a, i) => (
            <Reveal as="li" key={a.url + i} index={i}>
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:text-g flex min-h-20 flex-wrap items-center gap-x-5 gap-y-2 py-5 transition-colors"
              >
                <Chip tone={tones[a.source]} className="w-28 justify-center">
                  {t(a.source)}
                </Chip>
                <span className="font-display min-w-0 flex-1 basis-60 text-xl font-bold tracking-tight md:text-2xl">
                  {pick(a.title, locale)}
                  <span className="sr-only"> ({tc("external")})</span>
                </span>
                <time className="text-mute font-mono text-sm" dateTime={a.date}>
                  {formatDate(a.date, locale)}
                </time>
                <ArrowUpRight
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
