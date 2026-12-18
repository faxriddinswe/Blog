import { useLocale, useTranslations } from "next-intl";
import { LiteYouTube } from "@/components/ui/lite-youtube";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { PLACEHOLDER_VIDEO, lessons } from "@/content/lessons";
import { pick } from "@/lib/i18n";

export function Lessons() {
  const t = useTranslations("sections.lessons");
  const locale = useLocale();
  return (
    <section id="lessons" aria-labelledby="lessons-title" className="section-y">
      <div className="container-x">
        <SectionHeader
          index="06"
          label={t("label")}
          a={t("a")}
          o={t("o")}
          b={t("b")}
          id="lessons-title"
        />
        <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {lessons.map((l, i) => {
            const title = pick(l.title, locale);
            return (
              <Reveal
                as="li"
                key={i}
                index={i}
                className="w-[84%] shrink-0 snap-start md:w-auto"
              >
                <LiteYouTube
                  id={l.youtubeId}
                  title={title}
                  playLabel={t("play", { title })}
                  placeholder={l.youtubeId === PLACEHOLDER_VIDEO}
                />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {title}
                  </h3>
                  <span className="text-mute font-mono text-sm">{l.duration}</span>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
