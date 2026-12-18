import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SocialIcon, type SocialName } from "@/components/ui/social-icon";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";

const socials: { name: SocialName; label: string; href: string; handle: string }[] = [
  {
    name: "telegram",
    label: "Telegram",
    href: site.socials.telegram,
    handle: "@faxriddinswe",
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    href: site.socials.linkedin,
    handle: "in/faxriddinswe",
  },
  { name: "github", label: "GitHub", href: site.socials.github, handle: "faxriddinswe" },
  { name: "x", label: "X", href: site.socials.x, handle: "@faxriddinswe" },
];

export function Contact() {
  const t = useTranslations("sections.contact");
  const tc = useTranslations("common");
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <p className="label-mono mb-5">
              09 {"//"} {t("label")}
            </p>
            <h2 id="contact-title" className="h2-display">
              {t("l1")}
              <br />
              <span className="text-g">{t("l2")}</span>
            </h2>
            <p className="text-mute mt-5 max-w-md text-base md:text-lg">{t("sub")}</p>
          </Reveal>
          <ul aria-label={t("social")} className="mt-10 grid gap-3 sm:grid-cols-2">
            {socials.map((s, i) => (
              <Reveal as="li" key={s.name} index={i}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Card className="flex min-h-[72px] items-center gap-4 p-4">
                    <span className="bg-g/15 text-g inline-flex size-11 items-center justify-center rounded-xl">
                      <SocialIcon name={s.name} />
                    </span>
                    <span>
                      <span className="block font-semibold">{s.label}</span>
                      <span className="text-mute block text-sm">{s.handle}</span>
                      <span className="sr-only">({tc("external")})</span>
                    </span>
                  </Card>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal index={2}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
