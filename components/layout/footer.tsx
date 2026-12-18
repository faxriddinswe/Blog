import { useTranslations } from "next-intl";
import { LangSwitch } from "@/components/ui/lang-switch";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-line border-t pt-10 pb-28 md:pb-10">
      <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex flex-col gap-3">
          <Logo size={28} />
          <p className="text-mute text-sm">{t("rights")}</p>
        </div>
        <LangSwitch />
      </div>
    </footer>
  );
}
