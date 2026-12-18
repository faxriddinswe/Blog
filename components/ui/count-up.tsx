"use client";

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
  const numeric = typeof value === "number";
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!numeric || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setN(value);
      return;
    }
    let raf = 0;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        setN(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [numeric, value]);

  return (
    <span ref={ref}>
      {numeric ? n : value}
      {suffix}
    </span>
  );
}
