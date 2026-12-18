import { Briefcase, GraduationCap, Languages, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { about } from "@/content/about";
import { pick } from "@/lib/i18n";
import { toneBg, toneDot } from "@/lib/tone";
import { cn } from "@/lib/utils";

export function About() {
  const t = useTranslations("sections.about");
  const locale = useLocale();

  const facts = [
    {
      icon: MapPin,
      label: t("fLocation"),
      value: pick(about.facts.location, locale),
      tone: "g",
    },
    {
      icon: GraduationCap,
      label: t("fEducation"),
      value: pick(about.facts.education, locale),
      tone: "b",
    },
    {
      icon: Briefcase,
      label: t("fExperience"),
      value: pick(about.facts.experience, locale),
      tone: "y",
    },
    {
      icon: Languages,
      label: t("fLanguages"),
      value: pick(about.facts.languages, locale),
      tone: "r",
    },
  ] as const;

  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              index="01"
              label={t("label")}
              a={t("a")}
              o={t("o")}
              b={t("b")}
              id="about-title"
            />
            <div className="text-mute space-y-5 text-base md:text-lg">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} index={i}>
                  <p>{pick(p, locale)}</p>
                </Reveal>
              ))}
            </div>
            <Reveal index={2} className="mt-8 flex flex-wrap gap-3">
              <Button href="/resume.pdf" download>
                {t("cv")} ↓
              </Button>
              <Button href="#contact" variant="ghost">
                {t("contact")}
              </Button>
            </Reveal>
          </div>

          <ul className="grid content-start gap-4 sm:grid-cols-2 lg:mt-24">
            {facts.map((f, i) => (
              <Reveal as="li" key={f.label} index={i}>
                <Card className="h-full p-6">
                  <span
                    className={cn(
                      "mb-4 inline-flex size-11 items-center justify-center rounded-xl",
                      toneBg[f.tone],
                    )}
                  >
                    <f.icon size={20} aria-hidden />
                  </span>
                  <p className="label-mono mb-1.5">{f.label}</p>
                  <p className="font-display text-xl font-bold tracking-tight">
                    {f.value}
                  </p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="label-mono mb-8">{t("journey")}</h3>
          </Reveal>
          <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
            <span
              aria-hidden
              className="bg-line absolute top-2 bottom-2 left-[7px] w-px md:inset-x-0 md:top-[7px] md:bottom-auto md:left-0 md:h-px md:w-auto"
            />
            {about.journey.map((s, i) => (
              <Reveal as="li" key={i} index={i} className="relative pl-9 md:pt-9 md:pl-0">
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1.5 left-0 size-[15px] rounded-full md:top-0",
                    toneDot[s.tone],
                  )}
                />
                <p className="text-mute font-mono text-sm">{s.year}</p>
                <p className="font-display mt-1 text-lg leading-snug font-bold">
                  {pick(s.text, locale)}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
