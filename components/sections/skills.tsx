import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { NamedIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TechIcon } from "@/components/ui/tech-icon";
import { skills } from "@/content/skills";
import { pick } from "@/lib/i18n";
import { toneBg } from "@/lib/tone";
import { cn } from "@/lib/utils";

export function Skills() {
  const t = useTranslations("sections.skills");
  const locale = useLocale();
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y">
      <div className="container-x">
        <SectionHeader
          index="02"
          label={t("label")}
          a={t("a")}
          o={t("o")}
          b={t("b")}
          sub={t("sub")}
          id="skills-title"
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((c, i) => (
            <Reveal
              as="li"
              key={c.id}
              index={i}
              className={cn(c.wide && "lg:col-span-2")}
            >
              <Card className="h-full p-6 md:p-7">
                <div className="mb-5 flex items-center gap-4">
                  <span
                    className={cn(
                      "inline-flex size-12 items-center justify-center rounded-2xl",
                      toneBg[c.tone],
                    )}
                  >
                    <NamedIcon name={c.icon} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      {pick(c.title, locale)}
                    </h3>
                    <p className="text-mute text-sm">
                      {t("count", { n: c.items.length })}
                    </p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {c.items.map((it) => (
                    <li key={it.name}>
                      <Chip>
                        <TechIcon name={it.icon} />
                        {it.name}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
