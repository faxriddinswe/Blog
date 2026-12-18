import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NamedIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { services } from "@/content/services";
import { pick } from "@/lib/i18n";
import { toneBg } from "@/lib/tone";
import { cn } from "@/lib/utils";

export function Services() {
  const t = useTranslations("sections.services");
  const locale = useLocale();
  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="container-x">
        <SectionHeader
          index="04"
          label={t("label")}
          a={t("a")}
          o={t("o")}
          b={t("b")}
          sub={t("sub")}
          id="services-title"
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} index={i}>
              <Card className="h-full p-7">
                <span
                  className={cn(
                    "mb-6 inline-flex size-14 items-center justify-center rounded-2xl",
                    toneBg[s.tone],
                  )}
                >
                  <NamedIcon name={s.icon} size={26} />
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {pick(s.title, locale)}
                </h3>
                <p className="text-mute mt-3 text-[15px]">
                  {pick(s.description, locale)}
                </p>
              </Card>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-6">
          <div className="bg-g text-onG flex flex-col items-start justify-between gap-6 rounded-[28px] p-8 md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <p className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                {t("ctaTitle")}
              </p>
              <p className="mt-3 text-base opacity-85 md:text-lg">{t("ctaText")}</p>
            </div>
            <Button href="#contact" className="!bg-onG !text-g shrink-0 !shadow-none">
              {t("ctaButton")} →
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
