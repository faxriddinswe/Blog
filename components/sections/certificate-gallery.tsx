"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export type CertItem = {
  title: string;
  issuer: string;
  year: string;
  image: string;
  verifyUrl?: string;
};

const FOCUSABLE = "button:not([disabled]), a[href]";

export function CertificateGallery({
  items,
  swipe = true,
}: {
  items: CertItem[];
  swipe?: boolean;
}) {
  const t = useTranslations("sections.certificates");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) =>
      setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key === "ArrowRight") return step(1);
      if (e.key === "ArrowLeft") return step(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const f = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open !== null ? items[open] : null;

  return (
    <>
      <ul
        className={cn(
          swipe
            ? "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
            : "grid gap-4",
          "md:grid-cols-2 lg:grid-cols-3",
        )}
      >
        {items.map((c, i) => (
          <Reveal
            as="li"
            key={i}
            index={i}
            className={cn(swipe && "w-[84%] shrink-0 snap-start md:w-auto")}
          >
            <Card className="flex h-full flex-col overflow-hidden">
              <div className="border-line relative aspect-[4/3] border-b bg-white">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 84vw"
                  className="object-contain"
                />
                <button
                  type="button"
                  aria-label={`${t("zoom")}: ${c.title}`}
                  onClick={(e) => {
                    openerRef.current = e.currentTarget;
                    setOpen(i);
                  }}
                  className="glass border-line text-fg hover:text-g absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full border transition-colors"
                >
                  <Maximize2 size={18} aria-hidden />
                </button>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="label-mono normal-case">
                  {c.issuer} · {c.year}
                </p>
                <h3 className="font-display mt-2 flex-1 text-xl font-bold tracking-tight">
                  {c.title}
                </h3>
                <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                  <button
                    type="button"
                    onClick={(e) => {
                      openerRef.current = e.currentTarget;
                      setOpen(i);
                    }}
                    className="text-g inline-flex min-h-11 items-center hover:underline"
                  >
                    {t("view")}
                  </button>
                  {c.verifyUrl && (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-mute hover:text-g inline-flex min-h-11 items-center gap-1"
                    >
                      {t("verify")} <ArrowUpRight size={15} aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>

      {current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("dialog")}
          className="fixed inset-0 z-[70] flex flex-col bg-black/90 p-4"
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between text-white">
            <p className="font-display text-lg font-bold">{current.title}</p>
            <button
              type="button"
              onClick={close}
              aria-label={t("close")}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/30"
            >
              <X size={20} aria-hidden />
            </button>
          </div>
          <div
            className="relative my-4 min-h-0 flex-1"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <Image
              src={current.image}
              alt={current.title}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          {items.length > 1 && (
            <div className="flex justify-center gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t("prev")}
                className="inline-flex size-12 items-center justify-center rounded-full border border-white/30 text-white"
              >
                <ChevronLeft aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t("next")}
                className="inline-flex size-12 items-center justify-center rounded-full border border-white/30 text-white"
              >
                <ChevronRight aria-hidden />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
