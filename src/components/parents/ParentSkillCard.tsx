"use client";

import { useState, type MouseEvent } from "react";
import { Repeat2 } from "lucide-react";

// One of the eight skills as a flip card. Front: the number, the skill and its line. Back (violet):
// "You'll notice it when…" and what a parent sees. It flips on hover where there's a mouse (Tailwind's
// hover only applies on devices that can hover), on tap on touch screens, and with Enter or Space from the
// keyboard; with prefers-reduced-motion the two sides cross-fade instead of turning. Both sides share one
// grid cell, so the card is always as tall as the longer side and never changes size when it flips.
export default function ParentSkillCard({
  number,
  title,
  text,
  noticeLabel,
  notice,
}: {
  number: string;
  title: string;
  text: string;
  noticeLabel: string;
  notice: string;
}) {
  const [flipped, setFlipped] = useState(false);

  function onClick(event: MouseEvent) {
    // A mouse click where hover already flips the card does nothing (no card left stuck on its back);
    // taps and the keyboard (Enter or Space: a click with no pointer, detail 0) turn it.
    if (event.detail > 0 && window.matchMedia("(hover: hover)").matches) return;
    setFlipped((value) => !value);
  }

  const face = "col-start-1 row-start-1 flex flex-col rounded-xl p-5 motion-safe:[backface-visibility:hidden]";
  return (
    <li className="[perspective:1200px]">
      <button
        type="button"
        aria-pressed={flipped}
        onClick={onClick}
        className="group grid h-full w-full cursor-pointer rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        <span
          className={`col-start-1 row-start-1 grid motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:[transform-style:preserve-3d] motion-safe:group-hover:[transform:rotateY(180deg)] ${
            flipped ? "motion-safe:[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Front. */}
          <span
            aria-hidden={flipped}
            className={`${face} border border-ink/10 bg-white motion-reduce:transition-opacity motion-reduce:duration-300 motion-reduce:group-hover:opacity-0 ${
              flipped ? "motion-reduce:opacity-0" : ""
            }`}
          >
            <span className="flex items-start justify-between gap-3">
              {/* accent-strong: the accent as small text on white. */}
              <span className="text-[14px] font-medium leading-[1.4] text-accent-strong">{number}</span>
              <Repeat2 className="h-4 w-4 text-ink/35" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="mt-2 block text-[19px] font-normal leading-[1.3] text-ink">{title}</span>
            <span className="mt-1.5 block text-[15px] leading-[1.6] text-ink/70">{text}</span>
          </span>
          {/* Back. */}
          <span
            aria-hidden={!flipped}
            className={`${face} bg-accent text-on-accent motion-safe:[transform:rotateY(180deg)] motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:duration-300 motion-reduce:group-hover:opacity-100 ${
              flipped ? "motion-reduce:opacity-100" : ""
            }`}
          >
            <span className="text-[12px] uppercase leading-[1.4] tracking-[0.2em] text-on-accent/80">{noticeLabel}</span>
            <span className="mt-3 block text-[17px] leading-[1.5]">{notice}</span>
          </span>
        </span>
      </button>
    </li>
  );
}
