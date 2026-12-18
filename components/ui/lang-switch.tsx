"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { locales } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LangSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("common");
  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn("border-line inline-flex rounded-full border p-0.5", className)}
    >
      {locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className={cn(
            "inline-flex h-10 min-w-11 items-center justify-center rounded-full px-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-colors",
            l === locale ? "bg-g text-onG" : "text-mute hover:text-fg",
          )}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
