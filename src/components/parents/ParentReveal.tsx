"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";

// A gentle fade-and-rise as a block scrolls into view (once). Everything is visible in the HTML from the
// start: only blocks still below the screen when the page loads are hidden (by data-reveal), so nothing
// is ever lost without JavaScript, and nothing moves with reduced motion. The transition is only set on
// the way in, so a delay (for staggering) never slows hover effects inside.
export default function ParentReveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.reveal = "hidden";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        el.style.transitionDelay = `${delay}ms`;
        el.dataset.reveal = "shown";
        el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <Tag
      ref={ref}
      className={`data-[reveal=hidden]:translate-y-[18px] data-[reveal=hidden]:opacity-0 data-[reveal=shown]:transition-[opacity,translate] data-[reveal=shown]:duration-700 data-[reveal=shown]:ease-out ${className}`}
    >
      {children}
    </Tag>
  );
}
