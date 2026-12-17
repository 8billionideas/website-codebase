"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Activity, Briefcase, Coins, Cpu, Heart, Leaf, Lightbulb, Users, type LucideIcon } from "lucide-react";
import { parentLearningAreas } from "@/content/parents";

// The schools homepage pillar cards' icons (as on the Online Academy tiles).
const ICONS: Record<string, LucideIcon> = { Activity, Briefcase, Coins, Cpu, Heart, Leaf, Lightbulb, Users };

// /parents: the eight learning areas as a wheel (unlike the GCSE page's vertical tabs and the Online
// Academy's tile grid). From 768px the areas sit as nodes around a thin orbit, clockwise from the top,
// with a centre panel; below 768px they're a sideways-scrolling row of pills with the panel underneath.
// Clicking or focusing a node selects it (a violet fill, slightly larger) and the panel fades to that
// area's name, detail and the skills it builds most (the Online Academy tiles' content). Tabs pattern:
// arrow keys move round the wheel (or along the row) and select as they go, Home and End jump to the
// ends, Enter and Space select. The first area is selected to start. Motion is a short fade and scale,
// off with prefers-reduced-motion.
export default function ParentLearningAreaWheel() {
  const { areas, skillsLabel, eyebrow } = parentLearningAreas;
  const [selected, setSelected] = useState(0);
  const wheelNodes = useRef<(HTMLButtonElement | null)[]>([]);
  const pills = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function onKeyDown(event: KeyboardEvent, buttons: (HTMLButtonElement | null)[]) {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (event.key in moves) next = (selected + moves[event.key] + areas.length) % areas.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = areas.length - 1;
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    buttons[next]?.focus();
  }

  const area = areas[selected];
  const tabProps = (i: number, prefix: string) => ({
    type: "button" as const,
    role: "tab",
    id: `${baseId}-${prefix}-${i}`,
    "aria-selected": i === selected,
    "aria-controls": `${baseId}-${prefix}-panel`,
    tabIndex: i === selected ? 0 : -1,
    onFocus: () => setSelected(i),
    onClick: () => setSelected(i),
  });

  // The panel's content, keyed so it fades in when the area changes.
  const detail = (centred: boolean) => (
    <div
      key={area.name}
      className={`transition-opacity duration-300 ease-out starting:opacity-0 motion-reduce:transition-none ${centred ? "text-center" : ""}`}
    >
      <h3 className="text-[24px] font-light leading-[1.2] text-ink md:text-[28px]">{area.name}</h3>
      <p className="mt-2 text-[16px] leading-[1.6] text-ink/75 md:text-[17px]">{area.detail}</p>
      <p className="mt-4 text-[12px] uppercase tracking-[0.2em] text-ink/55">{skillsLabel}</p>
      <ul className={`mt-2 flex list-none flex-wrap gap-2 p-0 ${centred ? "justify-center" : ""}`}>
        {area.skills.map((skill) => (
          <li key={skill} className="rounded-full bg-accent/10 px-3 py-1 text-[14px] leading-[1.5] text-accent-strong">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      {/* From 768px: the wheel. Nodes are placed by angle on a circle of radius --r. */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[680px] [--r:41.5%] md:block lg:max-w-[720px]">
        <div aria-hidden="true" className="absolute inset-[8.5%] rounded-full border border-dashed border-accent/30" />
        <div
          id={`${baseId}-wheel-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-wheel-${selected}`}
          className="absolute top-1/2 left-1/2 flex aspect-square w-[54%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white px-[6%] shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-accent)_25%,transparent),0_20px_50px_-20px_color-mix(in_oklab,var(--color-accent)_35%,transparent)]"
        >
          {detail(true)}
        </div>
        {/* The nodes' layer covers the wheel but lets clicks through to nothing but the nodes. */}
        <div
          role="tablist"
          aria-label={eyebrow}
          onKeyDown={(e) => onKeyDown(e, wheelNodes.current)}
          className="pointer-events-none absolute inset-0"
        >
          {areas.map((a, i) => {
            const Icon = ICONS[a.icon] ?? Lightbulb;
            const active = i === selected;
            // Clockwise from the top, the first area at 12 o'clock.
            const angle = (i / areas.length) * 2 * Math.PI - Math.PI / 2;
            const position = {
              left: `calc(50% + ${Math.cos(angle).toFixed(4)} * var(--r))`,
              top: `calc(50% + ${Math.sin(angle).toFixed(4)} * var(--r))`,
            } as CSSProperties;
            return (
              <button
                key={a.name}
                ref={(el) => {
                  wheelNodes.current[i] = el;
                }}
                {...tabProps(i, "wheel")}
                style={position}
                className="group pointer-events-auto absolute flex w-[124px] -translate-x-1/2 -translate-y-[28px] cursor-pointer flex-col items-center gap-2 rounded-xl text-center focus-visible:outline-none"
              >
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-out motion-reduce:transition-none group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-paper ${
                    active
                      ? "scale-110 border-accent bg-accent text-on-accent"
                      : "border-ink/10 bg-white text-ink/70 group-hover:border-accent/60 group-hover:text-accent-strong"
                  }`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span
                  className={`text-[15px] leading-[1.25] ${active ? "font-medium text-accent-strong" : "text-ink group-hover:text-accent-strong"}`}
                >
                  {a.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Below 768px: a row of pills that scrolls sideways, the panel below. */}
      <div className="md:hidden">
        <div
          role="tablist"
          aria-label={eyebrow}
          onKeyDown={(e) => onKeyDown(e, pills.current)}
          className="-mx-6 flex gap-2 overflow-x-auto px-6 pt-1 pb-3 [scrollbar-width:none]"
        >
          {areas.map((a, i) => {
            const Icon = ICONS[a.icon] ?? Lightbulb;
            const active = i === selected;
            return (
              <button
                key={a.name}
                ref={(el) => {
                  pills.current[i] = el;
                }}
                {...tabProps(i, "pill")}
                onFocus={() => {
                  setSelected(i);
                  pills.current[i]?.scrollIntoView({ block: "nearest", inline: "nearest" });
                }}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] leading-[1.3] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
                  active ? "border-accent bg-accent text-on-accent" : "border-ink/15 bg-white text-ink"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                {a.name}
              </button>
            );
          })}
        </div>
        <div
          id={`${baseId}-pill-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-pill-${selected}`}
          className="mt-2 rounded-xl border border-accent/40 bg-white p-6"
        >
          {detail(false)}
        </div>
      </div>
    </>
  );
}
