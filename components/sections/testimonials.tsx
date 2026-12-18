import { Quote } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { testimonials } from "@/content/testimonials";
import { pick } from "@/lib/i18n";
import { toneBg, toneText } from "@/lib/tone";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const t = useTranslations("sections.testimonials");
  const locale = useLocale();
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section-y">
      <div className="container-x">
        <SectionHeader
          index="08"
          label={t("label")}
          a={t("a")}
          o={t("o")}
          b={t("b")}
          id="testimonials-title"
        />
        <ul className="grid gap-4 md:grid-cols-2">
          {testimonials.map((x, i) => (
            <Reveal as="li" key={i} index={i}>
              <Card as="figure" className="flex h-full flex-col p-8">
                <Quote
                  aria-hidden
                  size={44}
                  className={cn("mb-5", toneText[x.tone])}
                  fill="currentColor"
                />
                <blockquote className="flex-1 text-lg leading-relaxed">
                  {pick(x.text, locale)}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span
                    aria-hidden
                    className={cn(
                      "font-display inline-flex size-12 items-center justify-center rounded-full text-lg font-bold",
                      toneBg[x.tone],
                    )}
                  >
                    {x.name.replace(/[^\p{L}]/gu, "").charAt(0) || "·"}
                  </span>
                  <span>
                    <span className="block font-semibold">{x.name}</span>
                    <span className="text-mute block text-sm">
                      {pick(x.role, locale)}
                    </span>
                  </span>
                </figcaption>
              </Card>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
