import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="label-mono mb-5">404</p>
      <h1 className="h1-display">
        {t("title")}
        <span className="text-g">.</span>
      </h1>
      <p className="text-mute mt-6 mb-10 max-w-md text-lg">{t("text")}</p>
      <Button href="/" internal>
        {t("home")}
      </Button>
    </div>
  );
}
