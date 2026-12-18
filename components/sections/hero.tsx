import { Download, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { Outline } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/content/site";

export function Hero() {
  const t = useTranslations("hero");
  const stats = [
    { value: site.stats.years, label: t("statYears") },
    { value: site.stats.projects, label: t("statProjects") },
    { value: site.stats.clients, label: t("statClients") },
  ];

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24"
    >
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div className="flex flex-col items-start">
          <Reveal>
            <p className="label-mono mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 tracking-wide normal-case">
              <span
                aria-hidden
                className="bg-g inline-block size-2.5 rounded-full"
                style={{ animation: "pulse-dot 1.8s ease-out infinite" }}
              />
              <span>
                {t("location")} · {t("available")}
              </span>
            </p>
          </Reveal>
          <Reveal index={1}>
            <h1 id="hero-title" className="h1-display lg:text-[clamp(56px,5.4vw,80px)]">
              {t("h1a")}
              <br />
              <Outline>{t("h1b")}</Outline>
              <br />
              {t("h1c")}
              <span className="text-g">.</span>
            </h1>
          </Reveal>
          <Reveal index={2}>
            <p className="text-mute mt-7 max-w-xl text-base md:text-lg">{t("intro")}</p>
          </Reveal>
          <Reveal index={3} className="mt-9 flex w-full flex-wrap gap-3">
            <Button href="#contact" className="w-full sm:w-auto">
              {t("ctaStart")}
              <ArrowRight size={18} aria-hidden />
            </Button>
            <Button href="#projects" variant="ghost" className="flex-1 sm:flex-none">
              {t("ctaWork")}
            </Button>
            <Button
              href="/resume.pdf"
              variant="ghost"
              download
              className="flex-1 sm:flex-none"
            >
              <Download size={18} aria-hidden />
              {t("ctaCv")}
            </Button>
          </Reveal>
          <Reveal index={4} className="mt-12 w-full">
            <dl className="border-line grid max-w-xl grid-cols-3 gap-4 border-t pt-8">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="text-mute order-2 text-[13px] leading-snug">
                    {s.label}
                  </dt>
                  <dd className="font-display mb-1.5 text-4xl leading-none font-bold tracking-tight md:text-5xl">
                    <CountUp value={s.value} suffix="+" />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Photo comes first on mobile, right column on desktop */}
        <div className="relative order-first mx-auto w-full max-w-[340px] lg:order-last lg:max-w-none">
          <div
            aria-hidden
            className="absolute inset-[-8%] rounded-full blur-[60px]"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, var(--g), transparent 60%), radial-gradient(circle at 70% 70%, var(--b), transparent 60%)",
              animation: "breathe 7s ease-in-out infinite",
            }}
          />
          <Image
            src="/images/me.jpg"
            alt={t("photoAlt")}
            width={640}
            height={640}
            preload
            fetchPriority="high"
            loading="eager"
            sizes="(min-width: 1024px) 480px, (min-width: 420px) 420px, 90vw"
            className="relative aspect-[4/5] w-full rounded-[32px] object-cover object-[50%_15%]"
          />
        </div>
      </div>
    </section>
  );
}
