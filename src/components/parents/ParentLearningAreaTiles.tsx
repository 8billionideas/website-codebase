"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Activity, Briefcase, Coins, Cpu, Heart, Leaf, Lightbulb, Users, type LucideIcon } from "lucide-react";
import { parentLearningAreas } from "@/content/families";

// The schools homepage pillar cards' icons.
const ICONS: Record<string, LucideIcon> = { Activity, Briefcase, Coins, Cpu, Heart, Leaf, Lightbulb, Users };

// /families/online-academy: the eight learning areas as compact tiles (four across from 768px, two
// below; below 1024px the icon sits above the name, so "Entrepreneurship" fits on one line). Choosing a tile (click, Enter or Space) outlines and tints it and opens its panel directly
// below the grid: the area's name, what your child does and the skills it builds most. Arrow keys move
// between tiles (up and down by a row); the first is selected to start.
export default function ParentLearningAreaTiles() {
  const { areas, skillsLabel } = parentLearningAreas;
  const [selected, setSelected] = useState(0);
  const [focused, setFocused] = useState(0);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function onKeyDown(event: KeyboardEvent) {
    // Four across from 768px, two below.
    const columns = window.matchMedia("(min-width: 48rem)").matches ? 4 : 2;
    const moves: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns };
    let next: number | null = null;
    if (event.key in moves) next = Math.min(areas.length - 1, Math.max(0, focused + moves[event.key]));
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = areas.length - 1;
    if (next === null) return;
    event.preventDefault();
    setFocused(next);
    tiles.current[next]?.focus();
  }

  const area = areas[selected];
  return (
    <div>
      <div role="tablist" aria-label={parentLearningAreas.eyebrow} onKeyDown={onKeyDown} className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {areas.map((a, i) => {
          const Icon = ICONS[a.icon] ?? Lightbulb;
          const active = i === selected;
          return (
            <button
              key={a.name}
              ref={(el) => {
                tiles.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tile-${i}`}
              aria-selected={active}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === focused ? 0 : -1}
              onFocus={() => setFocused(i)}
              onClick={() => setSelected(i)}
              className={`flex min-h-16 cursor-pointer flex-col items-start gap-2 rounded-xl border px-3 py-3 text-left text-[clamp(12px,3.75vw,15px)] leading-[1.3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper lg:flex-row lg:px-4 lg:text-[16px] lg:items-center lg:gap-3 ${
                active ? "border-accent bg-accent/[0.08] font-medium text-ink" : "border-ink/10 bg-white text-ink hover:border-accent/50"
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${active ? "text-accent-strong" : "text-ink/70"}`} strokeWidth={1.5} aria-hidden="true" />
              {a.name}
            </button>
          );
        })}
      </div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tile-${selected}`}
        className="mt-3 overflow-hidden rounded-xl border border-accent/40 bg-white"
      >
        {/* Keyed, so each area's panel opens downwards and fades in. */}
        <div
          key={area.name}
          className="p-6 transition-[opacity,clip-path] duration-300 ease-out [clip-path:inset(0_0_0_0)] starting:opacity-0 starting:[clip-path:inset(0_0_100%_0)] motion-reduce:transition-none md:p-8"
        >
          <h3 className="text-[24px] font-light leading-[1.2] text-ink md:text-[28px]">{area.name}</h3>
          <p className="mt-2 max-w-[720px] text-[17px] leading-[1.6] text-ink/75">{area.detail}</p>
          <p className="mt-5 text-[12px] uppercase tracking-[0.2em] text-ink/55">{skillsLabel}</p>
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
