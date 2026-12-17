"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

// /families/international-gcse, "Topics your child can explore": the project themes as tabs. From
// 768px a vertical list of theme names on the left (the selected one in the accent colour with a left
// border) and the selected theme's panel on the right; below that, a row of pills that scrolls sideways
// above the panel. The panel is only as tall as its content, top-aligned with the list (December 2026),
// and fades and slides in when the theme changes. Arrow keys move between
// themes (and select them), Home and End jump to the first and last.
export default function ParentThemeTabs({
  themes,
  label,
  questionLabel,
}: {
  themes: { name: string; question: string }[];
  label: string;
  questionLabel: string;
}) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function select(i: number) {
    setSelected(i);
    tabs.current[i]?.focus();
    tabs.current[i]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function onKeyDown(event: KeyboardEvent) {
    const last = themes.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (selected + 1) % themes.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (selected - 1 + themes.length) % themes.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
  }

  const theme = themes[selected];
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-[240px_1fr] md:gap-10 lg:grid-cols-[280px_1fr]">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0 md:pb-0"
      >
        {themes.map((t, i) => {
          const active = i === selected;
          return (
            <button
              key={t.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={active}
              aria-controls={`${baseId}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(i)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[15px] leading-[1.4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper md:rounded-none md:border-0 md:border-l-2 md:px-5 md:py-3 md:text-left md:text-[17px] ${
                active
                  ? "border-accent bg-accent font-medium text-on-accent md:bg-accent/[0.08] md:text-accent-strong"
                  : "border-ink/15 bg-white text-ink/75 hover:text-ink md:border-ink/10 md:bg-transparent md:hover:border-ink/30"
              }`}
            >
              {t.name}
            </button>
          );
        })}
      </div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${selected}`}
        tabIndex={0}
        className="self-start rounded-xl border border-ink/10 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {/* Keyed, so each theme's content fades and slides in. */}
        <div
          key={theme.name}
          className="p-6 transition-[opacity,translate] duration-300 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none md:p-8"
        >
          <p className="text-[14px] leading-[1.4] text-ink/55">
            {String(selected + 1).padStart(2, "0")} / {String(themes.length).padStart(2, "0")}
          </p>
          <h3 className="mt-1 text-[26px] font-light leading-[1.2] text-ink md:text-[32px]">{theme.name}</h3>
          <p className="mt-4 text-[12px] uppercase tracking-[0.2em] text-accent-strong">{questionLabel}</p>
          <p className="mt-2 max-w-[600px] text-[19px] leading-[1.5] text-ink/80 md:text-[22px]">{theme.question}</p>
        </div>
      </div>
    </div>
  );
}
