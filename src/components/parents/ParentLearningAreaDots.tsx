"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { parentLearningAreas } from "@/content/families";

// The 8billionideas logo mark's eight dots (public/images/logo.svg), centres in a 214 × 149 box with the
// same arrangement and spacing: two on top, four across the middle, two below on the right. Area 1 is the
// top-left dot, then left to right, row by row.
const DOTS: [number, number][] = [
  [60, 18],
  [148, 18],
  [18, 62],
  [60, 62],
  [104, 62],
  [148, 62],
  [104, 106],
  [148, 106],
];
const BOX = { x: -12, y: -12, width: 214, height: 149 };
// Each dot's diameter, as a share of the box width (the logo's dots, radius 17 in this box).
const DOT_SIZE = `${((34 / BOX.width) * 100).toFixed(2)}%`;

// /families: the eight learning areas as the logo's dots (an idea from the dot interaction on
// /gec-academy), with a compact panel beside them from 768px (below them on mobile). The selected dot is
// violet and slightly larger; the others are a light violet. Hovering a dot previews its area (violet,
// its name in a small label above it, the panel switching to it) until the pointer leaves; clicking or
// focusing selects it. Tabs pattern: each dot is a tab named after its area, arrow keys move between them
// in order and select as they go, Home and End jump to the ends. The first area is selected to start.
// Colour, size and the panel fade are short transitions, off with prefers-reduced-motion.
export default function ParentLearningAreaDots() {
  const { areas, skillsLabel, eyebrow } = parentLearningAreas;
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const shown = hovered ?? selected;

  function onKeyDown(event: KeyboardEvent) {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (event.key in moves) next = (selected + moves[event.key] + areas.length) % areas.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = areas.length - 1;
    if (next === null) return;
    event.preventDefault();
    setHovered(null);
    setSelected(next);
    dots.current[next]?.focus();
  }

  const area = areas[shown];
  return (
    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:gap-16">
      {/* Room above the top row for its labels. */}
      <div className="pt-9">
        <div
          role="tablist"
          aria-label={eyebrow}
          onKeyDown={onKeyDown}
          onPointerLeave={() => setHovered(null)}
          className="relative mx-auto w-full max-w-[240px] md:mx-0 md:max-w-[340px]"
          style={{ aspectRatio: `${BOX.width} / ${BOX.height}` }}
        >
          {areas.map((a, i) => {
            const [cx, cy] = DOTS[i];
            const on = i === shown;
            return (
              <button
                key={a.name}
                ref={(el) => {
                  dots.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-dot-${i}`}
                aria-label={a.name}
                aria-selected={i === selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={i === selected ? 0 : -1}
                // Only a mouse previews on hover (a tap would leave the preview stuck).
                onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(i)}
                onFocus={() => setSelected(i)}
                onClick={() => {
                  setHovered(null);
                  setSelected(i);
                }}
                style={{
                  left: `${(((cx - BOX.x) / BOX.width) * 100).toFixed(2)}%`,
                  top: `${(((cy - BOX.y) / BOX.height) * 100).toFixed(2)}%`,
                  width: DOT_SIZE,
                }}
                className={`group absolute aspect-square -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:outline-none ${on ? "z-10" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`block h-full w-full rounded-full transition-[background-color,transform] duration-300 ease-out motion-reduce:transition-none group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-paper ${
                    on ? "scale-[1.15] bg-accent" : "bg-accent/20"
                  }`}
                />
                {/* The area's name, above the dot it belongs to. */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-full bg-ink px-2.5 py-1 text-[12px] leading-[1.3] whitespace-nowrap text-white transition-opacity duration-200 motion-reduce:transition-none ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {a.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-dot-${selected}`}
        className="rounded-xl border border-accent/40 bg-white"
      >
        {/* Keyed, so each area's content fades in. */}
        <div key={area.name} className="p-6 transition-opacity duration-300 ease-out starting:opacity-0 motion-reduce:transition-none md:p-7">
          <h3 className="text-[24px] font-light leading-[1.2] text-ink md:text-[28px]">{area.name}</h3>
          <p className="mt-2 text-[16px] leading-[1.6] text-ink/75 md:text-[17px]">{area.detail}</p>
          <p className="mt-4 text-[12px] uppercase tracking-[0.2em] text-ink/55">{skillsLabel}</p>
          <ul className="mt-2 flex list-none flex-wrap gap-2 p-0">
            {area.skills.map((skill) => (
              <li key={skill} className="rounded-full bg-accent/10 px-3 py-1 text-[14px] leading-[1.5] text-accent-strong">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
