import type { Tone } from "@/content/schema";

export const toneBg: Record<Tone, string> = {
  g: "bg-g/15 text-g",
  b: "bg-b/15 text-b",
  r: "bg-r/15 text-r",
  y: "bg-y/15 text-[color-mix(in_srgb,var(--y)_55%,var(--fg))]",
};
export const toneText: Record<Tone, string> = {
  g: "text-g",
  b: "text-b",
  r: "text-r",
  y: "text-[color-mix(in_srgb,var(--y)_55%,var(--fg))]",
};
export const toneDot: Record<Tone, string> = {
  g: "bg-g shadow-[0_0_14px_var(--g)]",
  b: "bg-b shadow-[0_0_14px_var(--b)]",
  r: "bg-r shadow-[0_0_14px_var(--r)]",
  y: "bg-y shadow-[0_0_14px_var(--y)]",
};
