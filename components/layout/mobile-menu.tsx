"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";
import { navItems } from "@/content/site";
import { Button } from "@/components/ui/button";
import { LangSwitch } from "@/components/ui/lang-switch";
import { Logo } from "@/components/ui/logo";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations("nav");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !ref.current) return;
      const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={t("mobile")}
          data-testid="mobile-menu"
          className="bg-bg fixed inset-0 z-[60] flex flex-col overflow-y-auto px-5 pt-4 pb-8 xl:hidden"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex h-[60px] items-center justify-between">
            <Logo size={32} />
            <button
              type="button"
              onClick={onClose}
              aria-label={t("closeMenu")}
              className="border-line inline-flex size-11 items-center justify-center rounded-full border"
            >
              <X size={20} aria-hidden />
            </button>
          </div>
          <nav aria-label={t("mobile")} className="mt-6 flex-1">
            <ul>
              {navItems.map((id, i) => (
                <li key={id} className="border-line border-b">
                  <Link
                    href={`/#${id}`}
                    onClick={onClose}
                    className="font-display flex min-h-16 items-baseline gap-4 py-3 text-[34px] leading-none font-bold tracking-tight"
                  >
                    <span className="text-mute font-mono text-sm font-normal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t(id)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 flex flex-col gap-4">
            <LangSwitch className="self-start" />
            <Button href="/#contact" internal onClick={onClose} className="w-full">
              {t("contact")}
            </Button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
