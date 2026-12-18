"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1200;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
// 350 → "350+", 1000000 → "1,000,000+" (the count; it ends on the figure as written, "1 million+").
const format = (n: number, suffix: string) => `${n.toLocaleString("en-GB")}${suffix}`;

// A big figure that counts up from 0 once, over 1.2s with an ease-out, when it first scrolls into view.
// The figure as written ("350+") is in the HTML from the start and is what screen readers read (no live
// region): while counting it's only made transparent, and the moving number is a separate,
// aria-hidden copy on top. With reduced motion, or without IntersectionObserver, it just shows the figure.
export default function ParentCountUp({ figure, value, className = "" }: { figure: string; value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // null: showing the figure as written; a number: counting (or waiting at 0 to start).
  const [count, setCount] = useState<number | null>(null);
  const suffix = figure.endsWith("+") ? "+" : "";

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    // Wait at 0 until it's in view (it starts well below the fold).
    frame = requestAnimationFrame(() => setCount(0));
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          if (t >= 1) {
            setCount(null);
            return;
          }
          setCount(Math.round(easeOut(t) * value));
          frame = requestAnimationFrame(tick);
        };
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={`relative inline-block whitespace-nowrap ${className}`}>
      <span className={count === null ? undefined : "opacity-0"}>{figure}</span>
      {count !== null && (
        <span aria-hidden="true" className="absolute top-0 left-0 tabular-nums">
          {format(count, suffix)}
        </span>
      )}
    </span>
  );
}
