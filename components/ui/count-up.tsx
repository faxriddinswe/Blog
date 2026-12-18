"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Animates 0 → value when scrolled into view. Non-numeric values (placeholders) render as-is. */
export function CountUp({
  value,
  suffix = "",
}: {
  value: number | string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const numeric = typeof value === "number";
  const [n, setN] = useState(numeric ? (reduce ? value : 0) : 0);

  useEffect(() => {
    if (!numeric || !inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, numeric, reduce, value]);

  return (
    <span ref={ref}>
      {numeric ? n : value}
      {suffix}
    </span>
  );
}
