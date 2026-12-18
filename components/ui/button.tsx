"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost";

const base =
  "relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 disabled:pointer-events-none disabled:opacity-60";
const variants: Record<Variant, string> = {
  primary:
    "bg-g text-onG shadow-[0_8px_30px_-8px_color-mix(in_srgb,var(--g)_70%,transparent)] hover:shadow-[0_12px_40px_-6px_color-mix(in_srgb,var(--g)_80%,transparent)]",
  ghost: "border border-line bg-transparent text-fg hover:border-g hover:text-g",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
  magnet?: boolean;
};
type LinkProps = CommonProps & { href: string; internal?: boolean } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className" | "children"
  >;
type BtnProps = CommonProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

function onMove(e: MouseEvent<HTMLElement>) {
  if (
    !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)")
      .matches
  )
    return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.18}px, ${(e.clientY - (r.top + r.height / 2)) * 0.25}px)`;
}
function onLeave(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = "";
}

export function Button(props: LinkProps | BtnProps) {
  const { variant = "primary", className, children, magnet = true } = props;
  const cls = cn(base, variants[variant], className);
  const mag = magnet ? { onMouseMove: onMove, onMouseLeave: onLeave } : {};

  if (props.href !== undefined) {
    const { href, internal, ...rest } = props as LinkProps;
    const dom = omit(rest);
    if (internal) {
      return (
        <Link href={href} className={cls} {...mag} {...dom}>
          {children}
        </Link>
      );
    }
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...mag}
        {...dom}
      >
        {children}
      </a>
    );
  }
  const dom = omit(props as BtnProps);
  return (
    <button type="button" className={cls} {...mag} {...dom}>
      {children}
    </button>
  );
}

function omit<T extends object>(p: T) {
  const rest = { ...p } as Record<string, unknown>;
  delete rest.variant;
  delete rest.className;
  delete rest.children;
  delete rest.magnet;
  delete rest.href;
  delete rest.internal;
  return rest;
}
