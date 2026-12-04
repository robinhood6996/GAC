"use client";

import { useEffect, useRef } from "react";

/*
 * Counts a stat such as "5,000+" or "98%" up from 0 once it is on screen.
 * The server renders the final value (no-JS, crawlers and reduced motion keep it as is).
 */
export function CountUp({ value, duration = 1800, delay = 500 }: { value: string; duration?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\D*)([\d,.]+)(.*)$/);
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] ?? "").length;
    const fmt = new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: num.includes(",") });
    const write = (n: number) => (el.textContent = `${pre}${fmt.format(n)}${post}`);
    write(0);

    let raf = 0;
    let start = 0;
    const tick = (t: number) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      write(target * (1 - Math.pow(1 - p, 4))); // ease-out quart
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const run = () => { timer = window.setTimeout(() => (raf = requestAnimationFrame(tick)), delay); };
    let timer = 0;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); cancelAnimationFrame(raf); el.textContent = value; };
  }, [value, duration, delay]);

  return <span ref={ref} className="tabular-nums">{value}</span>;
}
