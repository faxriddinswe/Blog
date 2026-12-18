import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Chip({
  children,
  className,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "g" | "b" | "r" | "y";
}) {
  const tones = {
    default: "border-line text-fg",
    g: "border-g/40 text-g",
    b: "border-b/40 text-b",
    r: "border-r/40 text-r",
    y: "border-y/40 text-[color-mix(in_srgb,var(--y)_55%,var(--fg))]",
  } as const;
  return (
    <span
      className={cn(
        "bg-bg/40 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
