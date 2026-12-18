import { ArrowLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CertificateGallery } from "@/components/sections/certificate-gallery";
import { certificates } from "@/content/certificates";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/i18n";

export default async function CertificatesPage({
  params,
}: PageProps<"/[locale]/certificates">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("sections.certificates");
  const tp = await getTranslations("sections.projects");
  const items = certificates.map((c) => ({ ...c, title: pick(c.title, locale) }));
  return (
    <div className="container-x py-12 md:py-20">
      <Link
        href="/"
        className="text-mute hover:text-g mb-8 inline-flex min-h-11 items-center gap-2 text-sm"
      >
        <ArrowLeft size={16} aria-hidden /> {tp("back")}
      </Link>
      <p className="label-mono mb-5">
        07 {"//"} {t("label")}
      </p>
      <h1 className="h2-display">{t("pageTitle")}</h1>
      <p className="text-mute mt-5 mb-12 max-w-2xl text-base md:text-lg">
        {t("pageSub")}
      </p>
      <CertificateGallery items={items} swipe={false} />
    </div>
  );
}
