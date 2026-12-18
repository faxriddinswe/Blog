"use client";

import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function MobileBar() {
  const t = useTranslations("common");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      data-testid="mobile-bar"
      aria-hidden={hidden}
      inert={hidden}
      className={cn(
        "glass border-line fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden",
        hidden && "translate-y-full",
      )}
    >
      <Button href="/#contact" internal magnet={false} className="flex-1">
        {t("startProject")}
      </Button>
      <Button
        href={site.socials.telegram}
        variant="ghost"
        magnet={false}
        aria-label={t("telegram")}
        className="!w-12 !px-0"
      >
        <Send size={20} aria-hidden />
      </Button>
    </div>
  );
}
