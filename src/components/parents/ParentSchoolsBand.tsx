"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import Container from "@/components/layout/Container";
import { parentsHome } from "@/content/families";

// /families, straight under "Why families choose 8billionideas" (Cam, December 2026): the partner-schools
// band. A full-width plum band (the section's own colour, so there's no seam) holding a white panel whose
// top edge rises diagonally into the section (70px from 860px, 36px below). Collapsed, the panel is 420px
// tall: the heading, caption and the top of the logo image, faded to white at the foot, with a "See all
// schools" pill (plum, a mint chevron circle) that lifts on hover. Clicking anywhere on it, or Enter/Space,
// opens it: the diagonal straightens, the height eases to the content's own (recomputed on resize) and,
// after ~500ms, the panel scrolls to the middle of the screen. Escape or Close collapses it.
// Accessibility: collapsed, the panel is a button ("See all partner schools", aria-expanded="false");
// open, it's a plain region, so its heading and image read normally, and focus moves to Close (outside
// the panel, so it's never a control nested in a button), then back to the panel when it closes. One
// second transitions, none with prefers-reduced-motion.
const COLLAPSED_HEIGHT = 420;
const OPEN_PADDING = 72 + 80; // the content's top and bottom padding when open (pt-[72px] pb-20)

export default function ParentSchoolsBand() {
  const { schools } = parentsHome.whyUs;
  const [open, setOpen] = useState(false);
  const [openHeight, setOpenHeight] = useState<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);

  // The open height: the content's height plus its open padding, kept current as the width changes and
  // once the image has loaded.
  useLayoutEffect(() => {
    const el = content.current;
    if (!el) return;
    const measure = () => setOpenHeight(el.offsetHeight + OPEN_PADDING);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const expand = useCallback(() => {
    if (open) return;
    setOpen(true);
  }, [open]);

  const collapse = useCallback(() => {
    returnFocus.current = true;
    setOpen(false);
  }, []);

  // Open: Close takes focus, and after ~500ms the panel scrolls to the middle of the screen.
  // Closed again: focus goes back to the panel (now a button again).
  useEffect(() => {
    if (open) {
      closeButton.current?.focus({ preventScroll: true });
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const timer = window.setTimeout(() => {
        panel.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
      }, 500);
      const onKey = (event: globalThis.KeyboardEvent) => {
        if (event.key === "Escape") collapse();
      };
      document.addEventListener("keydown", onKey);
      return () => {
        window.clearTimeout(timer);
        document.removeEventListener("keydown", onKey);
      };
    }
    if (returnFocus.current) {
      returnFocus.current = false;
      panel.current?.focus({ preventScroll: true });
    }
  }, [open, collapse]);

  function onKeyDown(event: KeyboardEvent) {
    if (open) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      expand();
    }
  }

  return (
    <div className="bg-dark">
      <div className="relative">
        <div
          ref={panel}
          role={open ? "region" : "button"}
          tabIndex={open ? -1 : 0}
          aria-expanded={open ? undefined : false}
          aria-label={open ? undefined : schools.ariaLabel}
          aria-labelledby={open ? "partner-schools-heading" : undefined}
          onClick={expand}
          onKeyDown={onKeyDown}
          style={{ height: open && openHeight ? openHeight : COLLAPSED_HEIGHT }}
          className={`group relative overflow-hidden bg-white transition-[height,clip-path] duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-[200px] after:bg-linear-to-b after:from-transparent after:to-white/85 after:transition-opacity after:duration-1000 after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:after:transition-none ${
            open
              ? "cursor-default [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] after:opacity-0"
              : "cursor-pointer [clip-path:polygon(0_36px,100%_0,100%_100%,0_100%)] min-[860px]:[clip-path:polygon(0_70px,100%_0,100%_100%,0_100%)]"
          }`}
        >
          <Container
            className={`transition-[padding] duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${
              open ? "pt-[72px] pb-20" : "pt-20 min-[860px]:pt-[130px]"
            }`}
          >
            <div ref={content}>
              <h2
                id="partner-schools-heading"
                className="text-[clamp(26px,3vw,34px)] font-light leading-[1.2] tracking-[-0.01em] text-ink"
              >
                {schools.headingStart} <em className="text-accent">{schools.headingItalic}</em>
              </h2>
              <p className="mt-2 mb-7 text-[15px] leading-[1.5] text-ink/70">{schools.caption}</p>
              {schools.image.src && (
                <Image
                  src={schools.image.src}
                  width={schools.image.width}
                  height={schools.image.height}
                  alt={schools.image.alt}
                  loading="lazy"
                  sizes="(min-width: 1200px) 1104px, 100vw"
                  className="block h-auto w-full"
                />
              )}
            </div>
          </Container>
          {/* The visible label while collapsed (the panel's accessible name is aria-label). */}
          <span
            aria-hidden="true"
            className={`absolute bottom-[34px] left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-dark py-1.5 pr-1.5 pl-5 text-[14px] font-medium whitespace-nowrap text-white transition-[translate,box-shadow,opacity] duration-300 ease-out group-hover:-translate-y-[3px] group-hover:shadow-[0_14px_28px_-12px_color-mix(in_srgb,var(--color-dark)_55%,transparent)] group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-white motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 ${
              open ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            {schools.openLabel}
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-action text-on-action">
              <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </span>
        </div>
        {/* Close: lined up with the content column's right edge; only there (and focusable) when open. */}
        <div className="pointer-events-none absolute inset-x-0 top-10 z-20 min-[860px]:top-[72px]">
          <Container className="flex justify-end">
            <button
              ref={closeButton}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                collapse();
              }}
              className={`rounded-full bg-accent/10 px-3.5 py-1.5 text-[13px] leading-none text-accent transition-[opacity,background-color] duration-300 hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${
                open ? "pointer-events-auto visible opacity-100" : "invisible opacity-0"
              }`}
            >
              {schools.closeLabel}
            </button>
          </Container>
        </div>
      </div>
    </div>
  );
}
