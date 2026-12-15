"use client";

import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import ModalShell from "@/components/layout/ModalShell";
import CampImageSlot from "@/components/camps/CampImageSlot";
import { campThemesSection, type CampDetails, type CampTheme } from "@/content/camps";

// The camp theme cards on /parents/camps and the pop-out a theme with details opens (today Little
// Architects), in the /careers pattern (RoleList, RoleCard): the card's title is a button whose ::after
// covers the card; opening sets the URL hash to the theme's id (#little-architects) and closing clears
// it, without history entries; loading the page with that exact hash opens it. ModalShell gives a
// centred dialog from 640px and a nearly full-height bottom sheet below (Escape, ×, background to close;
// focus trap, scroll lock, focus back to the card). Every card has the careers hover (green outline,
// slight lift); only themes with details are clickable.
export default function CampThemes({ themes }: { themes: CampTheme[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  // The theme shown in the pop-out; kept while it animates out.
  const [shownId, setShownId] = useState<string | null>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();

  const open = useCallback((id: string) => {
    setOpenId(id);
    setShownId(id);
  }, []);

  useEffect(() => {
    const ids = themes.filter((theme) => theme.details).map((theme) => theme.id);
    const syncWithHash = () => {
      const hash = window.location.hash.slice(1);
      if (ids.includes(hash)) open(hash);
      else setOpenId((current) => (current && !hash ? null : current));
    };
    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, [themes, open]);

  function openTheme(id: string) {
    open(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
  }

  function close() {
    setOpenId(null);
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, "", `${pathname}${search}`);
  }

  const theme = themes.find((item) => item.id === shownId) ?? null;

  return (
    <>
      <ul className="mt-content grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 xl:grid-cols-4">
        {themes.map((item) => (
          <ThemeCard
            key={item.id}
            ref={(el) => {
              triggers.current[item.id] = el;
            }}
            theme={item}
            onOpen={item.details ? () => openTheme(item.id) : null}
          />
        ))}
      </ul>

      <ModalShell
        open={openId !== null}
        onClose={close}
        labelledBy={titleId}
        initialFocus={() => headingRef.current}
        returnFocusTo={() => (shownId ? triggers.current[shownId] ?? null : null)}
        panelClassName="bg-white sm:max-w-[680px]"
        variant="scroll-sheet"
        overlayOpacity={0.5}
        exitMs={200}
      >
        {theme?.details && (
          <div className="min-h-0 overflow-y-auto overscroll-contain px-6 pt-8 pb-8 sm:px-10 sm:pt-10 sm:pb-10">
            <div className="pr-10">
              <h2
                ref={headingRef}
                id={titleId}
                tabIndex={-1}
                className="text-balance text-[28px] font-light leading-[1.15] text-ink outline-none md:text-[32px]"
              >
                {theme.title}
              </h2>
              <AgeTag>{theme.ageTag}</AgeTag>
            </div>
            <ThemeDetails details={theme.details} />
          </div>
        )}
      </ModalShell>
    </>
  );
}

function AgeTag({ children }: { children: string }) {
  return (
    <p className="mt-3 inline-block self-start rounded-full border border-ink/15 px-3 py-1 text-[13px] leading-[1.4] text-ink/75">
      {children}
    </p>
  );
}

const CARD = [
  "group relative flex scroll-mt-28 flex-col overflow-hidden rounded-xl border border-ink/10 bg-white",
  "transition-[transform,box-shadow,border-color] duration-150 ease-out motion-reduce:transition-none",
  "hover:border-accent hover:shadow-[inset_0_0_0_1px_var(--color-accent),0_10px_28px_rgba(22,33,61,0.10)] motion-safe:hover:-translate-y-0.5",
  "has-[:focus-visible]:border-accent has-[:focus-visible]:shadow-[inset_0_0_0_1px_var(--color-accent),0_10px_28px_rgba(22,33,61,0.10)] motion-safe:has-[:focus-visible]:-translate-y-0.5",
  "has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-accent/40 has-[:focus-visible]:ring-offset-2",
].join(" ");

const ThemeCard = forwardRef<HTMLButtonElement, { theme: CampTheme; onOpen: (() => void) | null }>(function ThemeCard(
  { theme, onOpen },
  ref
) {
  return (
    <li id={theme.id} className={`${CARD} ${onOpen ? "cursor-pointer" : ""}`}>
      <CampImageSlot image={theme.image} sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="text-balance text-[22px] font-light leading-[1.2] text-ink md:text-[24px]">
          {onOpen ? (
            <button
              ref={ref}
              type="button"
              aria-haspopup="dialog"
              onClick={onOpen}
              className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none"
            >
              {theme.title}
            </button>
          ) : (
            theme.title
          )}
        </h3>
        <AgeTag>{theme.ageTag}</AgeTag>
        <p className="mt-4 text-[16px] leading-[1.6] text-ink/75">{theme.summary}</p>
        {onOpen && (
          <p className="mt-auto pt-6" aria-hidden="true">
            <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
              {campThemesSection.findOutMore}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
                strokeWidth={1.5}
              />
            </span>
          </p>
        )}
      </div>
    </li>
  );
});

const H3 = "text-[18px] font-medium leading-[1.3] text-ink";

// A list with accent ticks (what students learn) or small dots (what to bring).
function List({ items, marker }: { items: string[]; marker: "tick" | "dot" }) {
  return (
    <ul className="mt-3 list-none space-y-2 p-0">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[16px] leading-[1.55] text-ink/80">
          {marker === "tick" ? (
            <Check className="mt-[3px] h-4 w-4 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
          ) : (
            <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}

function ThemeDetails({ details }: { details: CampDetails }) {
  return (
    <>
      <p className="mt-6 text-[19px] font-light leading-[1.45] text-ink">{details.intro}</p>
      {details.paragraphs.map((text) => (
        <p key={text.slice(0, 24)} className="mt-4 text-[16px] leading-[1.65] text-ink/80">
          {text}
        </p>
      ))}

      <h3 className={`mt-8 ${H3}`}>{details.learnHeading}</h3>
      <List items={details.learn} marker="tick" />

      <h3 className={`mt-8 ${H3}`}>{details.skillsHeading}</h3>
      <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
        {details.skills.map((skill) => (
          <li key={skill} className="rounded-full bg-accent/[0.12] px-3 py-1 text-[13px] leading-[1.4] text-ink">
            {skill}
          </li>
        ))}
      </ul>

      <h3 className={`mt-8 ${H3}`}>{details.bringHeading}</h3>
      <p className="mt-3 text-[16px] leading-[1.65] text-ink/80">{details.bringLead}</p>
      <List items={details.bring} marker="dot" />
      <p className="mt-3 text-[16px] leading-[1.65] text-ink/80">{details.bringNote}</p>

      <h3 className={`mt-8 ${H3}`}>{details.wearHeading}</h3>
      <p className="mt-3 text-[16px] leading-[1.65] text-ink/80">{details.wear}</p>

      <p className="mt-8 border-t border-ink/10 pt-6 text-[17px] font-light leading-[1.5] text-ink">{details.closing}</p>
    </>
  );
}
