"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Globe, GraduationCap, House, Sparkles, type LucideIcon } from "lucide-react";
import { useParentEnquiry } from "@/components/parents/ParentEnquiryProvider";
import type { ParentWhoForOption } from "@/content/families";
import { FAMILIES_CONTACT_HREF, FAMILIES_ENQUIRY_FORM_ENABLED } from "@/lib/site-config";

const ICONS: Record<string, LucideIcon> = { Globe, GraduationCap, House, Sparkles };

const LINK_CLASS =
  "inline-block cursor-pointer py-2.5 text-left text-[16px] font-medium leading-6 text-accent underline decoration-transparent underline-offset-2 transition-colors hover:decoration-accent focus-visible:decoration-accent focus-visible:outline-none";

// /families/online-academy, "Which sounds most like you?" (Cam, December 2026): four first-person options
// as tabs (a 2×2 grid of compact buttons below 1024px, a stacked list from 1024px; the first selected to
// start; arrow keys move and select, Home and End jump to the ends), then one answer panel – a headline,
// two lines and a link (a page, an #anchor on this page or the enquiry pop-up). All four answers sit in
// the same grid cell, so the panel is always as tall as the longest and nothing jumps when the choice
// changes; the previous answer goes at once and the chosen one fades in (no fade with reduced motion).
// The selected option has a violet border on a light violet tint; the others are white with a thin
// border that turns violet on hover.
export default function ParentWhoForPicker({ label, options }: { label: string; options: ParentWhoForOption[] }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const openEnquiry = useParentEnquiry();

  function select(i: number) {
    setSelected(i);
    tabs.current[i]?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    const count = options.length;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (selected + 1) % count
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (selected - 1 + count) % count
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? count - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
  }

  return (
    <div>
      <p id={`${baseId}-label`} className="text-[12px] font-medium uppercase tracking-[0.2em] text-ink/70">
        {label}
      </p>
      <div
        role="tablist"
        aria-labelledby={`${baseId}-label`}
        onKeyDown={onKeyDown}
        className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-2.5"
      >
        {options.map((option, i) => {
          const Icon = ICONS[option.icon] ?? Sparkles;
          const active = i === selected;
          return (
            <button
              key={option.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={active}
              aria-controls={`${baseId}-panel-${i}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(i)}
              className={`flex cursor-pointer flex-col items-start gap-2.5 rounded-xl border p-3.5 text-left text-[14px] leading-[1.35] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:p-4 sm:text-[15px] lg:flex-row lg:items-center lg:gap-4 lg:px-5 lg:py-4 lg:text-[16.5px] motion-reduce:transition-none ${
                active ? "border-accent bg-accent/[0.06] text-ink" : "border-ink/10 bg-white text-ink/80 hover:border-accent hover:text-ink"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 motion-reduce:transition-none ${
                  active ? "bg-accent text-white" : "bg-accent/10 text-accent"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </span>
              {option.label}
            </button>
          );
        })}
      </div>
      {/* Every answer in one grid cell: the panel keeps the height of the longest. */}
      <div className="mt-5 grid rounded-2xl border border-accent/15 bg-white lg:mt-6">
        {options.map((option, i) => {
          const active = i === selected;
          const { link } = option;
          // While the enquiry form is off, its link goes to /families/contact.
          const href = link.href ?? FAMILIES_CONTACT_HREF;
          return (
            <div
              key={option.label}
              id={`${baseId}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${i}`}
              className={`[grid-area:1/1] p-6 lg:p-8 ${
                active ? "visible opacity-100 transition-opacity duration-300 ease-out motion-reduce:transition-none" : "invisible opacity-0"
              }`}
            >
              <h3 className="text-[24px] font-light leading-[1.2] text-ink lg:text-[28px]">{option.title}</h3>
              <p className="mt-3 max-w-[560px] text-[16px] leading-[1.65] text-ink/75">{option.text}</p>
              <div className="mt-1.5">
                {link.enquire && FAMILIES_ENQUIRY_FORM_ENABLED ? (
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    className={LINK_CLASS}
                    onClick={(event) => openEnquiry(event.currentTarget, link.enquire)}
                  >
                    {link.label}
                    <span aria-hidden="true">&nbsp;→</span>
                  </button>
                ) : href.startsWith("#") ? (
                  <a href={href} className={LINK_CLASS}>
                    {link.label}
                    <span aria-hidden="true">&nbsp;→</span>
                  </a>
                ) : (
                  <Link href={href} className={LINK_CLASS}>
                    {link.label}
                    <span aria-hidden="true">&nbsp;→</span>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
