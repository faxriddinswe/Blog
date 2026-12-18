import type { CSSProperties, ReactNode } from "react";

/**
 * Scroll-reveal wrapper. Server component: it only renders a data attribute;
 * the animation is CSS (see globals.css) and is triggered by <RevealObserver />.
 * Respects prefers-reduced-motion (CSS) — elements show instantly.
 */
export function Reveal({
  children,
  index = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  /** Stagger position — each step adds 60ms */
  index?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  return (
    <Tag
      data-reveal=""
      className={className}
      style={{ "--i": Math.min(index, 8) } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
