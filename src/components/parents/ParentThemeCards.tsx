"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

// The project themes as text-only cards: each opens (like the FAQ accordion) to show its example
// research question from /qualifications. Several can be open at once.
export default function ParentThemeCards({
  themes,
  questionLabel,
}: {
  themes: { name: string; question: string }[];
  questionLabel: string;
}) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const baseId = useId();

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <ul className="grid list-none grid-cols-1 items-start gap-4 p-0 md:grid-cols-2 lg:grid-cols-4">
      {themes.map((theme, i) => {
        const expanded = open.has(i);
        const buttonId = `${baseId}-theme-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <li
            key={theme.name}
            className={`rounded-xl border bg-white transition-colors duration-200 hover:border-accent ${
              expanded ? "border-accent" : "border-ink/10"
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                <span className="text-[18px] font-normal leading-[1.3] text-ink">{theme.name}</span>
                <Plus
                  className={`h-4 w-4 shrink-0 text-ink transition-transform duration-200 motion-reduce:transition-none ${
                    expanded ? "rotate-45" : ""
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none ${
                expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden" inert={!expanded}>
                <div className="px-6 pb-6">
                  <p className="text-[12px] uppercase tracking-[0.2em] text-ink/55">{questionLabel}</p>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink/75">{theme.question}</p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
