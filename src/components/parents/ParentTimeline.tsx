"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { parentsOnlineAcademyPage } from "@/content/parents";

// /parents/online-academy, the navy "Work towards the International GCSE" band: the progression timeline
// (DRAFT – confirm with the team). Four stages, across from 768px and down the left below, each a dot on
// a connecting line with its ages and title; the line fills in violet up to the stage that's showing.
// Hovering a stage with a mouse previews it; clicking, tapping or focusing selects it. The showing stage's
// dot is violet and slightly larger, and its description is in a small panel below the timeline. Tabs
// pattern: arrow keys move between stages (and select them), Home and End jump to the ends. The first
// stage is selected to start. Short transitions, off with prefers-reduced-motion.
export default function ParentTimeline() {
  const { timeline, eyebrow } = parentsOnlineAcademyPage.qualification;
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const stages = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const shown = hovered ?? selected;
  const stage = timeline[shown];

  function onKeyDown(event: KeyboardEvent) {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (event.key in moves) next = Math.min(timeline.length - 1, Math.max(0, selected + moves[event.key]));
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = timeline.length - 1;
    if (next === null) return;
    event.preventDefault();
    setHovered(null);
    setSelected(next);
    stages.current[next]?.focus();
  }

  return (
    <div className="mt-content">
      <div
        role="tablist"
        aria-label={eyebrow}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        onPointerLeave={() => setHovered(null)}
        className="grid grid-cols-1 md:grid-cols-4"
      >
        {timeline.map((s, i) => {
          const on = i === shown;
          const last = i === timeline.length - 1;
          return (
            <button
              key={s.title}
              ref={(el) => {
                stages.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-stage-${i}`}
              aria-selected={i === selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === selected ? 0 : -1}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(i)}
              onFocus={() => setSelected(i)}
              onClick={() => {
                setHovered(null);
                setSelected(i);
              }}
              className="group relative flex cursor-pointer flex-col items-start justify-start pb-7 pl-10 text-left focus-visible:outline-none md:pt-10 md:pr-6 md:pb-0 md:pl-0"
            >
              {/* The line to the next stage: violet once the timeline has reached it. */}
              {!last && (
                <span
                  aria-hidden="true"
                  className={`absolute top-[24px] -bottom-[2px] left-[8px] w-[2px] transition-colors duration-300 motion-reduce:transition-none md:top-[8px] md:right-0 md:bottom-auto md:left-[24px] md:h-[2px] md:w-auto ${
                    i < shown ? "bg-accent-on-dark" : "bg-white/20"
                  }`}
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute top-[2px] left-0 h-[18px] w-[18px] rounded-full border-2 transition-[transform,background-color,border-color] duration-300 ease-out motion-reduce:transition-none group-focus-visible:ring-2 group-focus-visible:ring-accent-on-dark group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-ink md:top-0 ${
                  on
                    ? "scale-125 border-accent-on-dark bg-accent-on-dark"
                    : i < shown
                      ? "border-accent-on-dark bg-ink"
                      : "border-white/40 bg-ink group-hover:border-accent-on-dark"
                }`}
              />
              <span className="block text-[12px] uppercase tracking-[0.2em] text-accent-on-dark">{s.ages}</span>
              <span
                className={`mt-1.5 block text-[18px] leading-[1.3] transition-colors md:text-[19px] ${on ? "text-white" : "text-white/70 group-hover:text-white"}`}
              >
                {s.title}
              </span>
            </button>
          );
        })}
      </div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-stage-${selected}`}
        className="mt-6 rounded-xl border-2 border-accent-on-dark/60 bg-white/[0.04] md:mt-8"
      >
        {/* Keyed, so each stage's description fades in. */}
        <div key={stage.title} className="px-6 py-5 transition-opacity duration-300 ease-out starting:opacity-0 motion-reduce:transition-none">
          <p className="text-[12px] uppercase tracking-[0.2em] text-accent-on-dark">
            {stage.ages} · {stage.title}
          </p>
          <p className="mt-2 max-w-[720px] text-[17px] leading-[1.6] text-white/85">{stage.text}</p>
        </div>
      </div>
    </div>
  );
}
