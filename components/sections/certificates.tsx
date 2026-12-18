import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { certificates } from "@/content/certificates";
import { pick } from "@/lib/i18n";
import { CertificateGallery } from "./certificate-gallery";

export function Certificates() {
  const t = useTranslations("sections.certificates");
  const locale = useLocale();
  const items = certificates.map((c) => ({ ...c, title: pick(c.title, locale) }));
  return (
    <section id="certificates" aria-labelledby="certs-title" className="section-y">
      <div className="container-x">
        <SectionHeader
          index="07"
          label={t("label")}
          a={t("a")}
          o={t("o")}
          b={t("b")}
          id="certs-title"
          action={
            <Button href="/certificates" internal variant="ghost" className="!min-h-11">
              {t("all")} <ArrowRight size={16} aria-hidden />
            </Button>
          }
        />
        <CertificateGallery items={items.slice(0, 6)} />
      </div>
    </section>
  );
}
