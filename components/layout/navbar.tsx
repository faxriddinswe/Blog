"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "@/content/site";
import { Button } from "@/components/ui/button";
import { LangSwitch } from "@/components/ui/lang-switch";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";
import { useActiveSection } from "./use-active-section";

export function Navbar() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(navItems, isHome);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "glass border-line sticky top-0 z-50 border-b transition-[height] duration-300",
        )}
      >
        <div
          className={cn(
            "container-x flex items-center justify-between gap-4 transition-[height] duration-300",
            scrolled ? "h-16" : "h-[76px]",
          )}
        >
          <Link href="/" aria-label={tc("home")} className="rounded-full">
            <Logo size={34} />
          </Link>

          <nav aria-label={t("main")} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((id) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition-colors",
                      active === id ? "bg-g/12 text-g" : "text-mute hover:text-fg",
                    )}
                  >
                    {t(id)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <LangSwitch className="hidden md:inline-flex" />
            <ThemeToggle />
            <Button
              href="/#contact"
              internal
              className="hidden !min-h-11 !px-5 md:inline-flex"
            >
              {t("contact")}
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={open}
              aria-haspopup="dialog"
              className="border-line inline-flex size-11 items-center justify-center rounded-full border md:hidden"
            >
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
