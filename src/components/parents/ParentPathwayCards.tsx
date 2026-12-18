import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { parentsGcsePage, parentsHome } from "@/content/families";

type Product = (typeof parentsHome.options.products)[number];

// The logo mark's eight dots (as in ParentLearningAreaDots: centres in a 214 × 149 box, radius 17), each
// with its own small shift on hover (dx, dy, in the same units) and its own light violet.
const DOTS: { x: number; y: number; dx: number; dy: number; opacity: number }[] = [
  { x: 60, y: 18, dx: -6, dy: -5, opacity: 0.35 },
  { x: 148, y: 18, dx: 5, dy: -7, opacity: 0.6 },
  { x: 18, y: 62, dx: -8, dy: 2, opacity: 0.5 },
  { x: 60, y: 62, dx: -2, dy: 6, opacity: 1 },
  { x: 104, y: 62, dx: 3, dy: -6, opacity: 0.45 },
  { x: 148, y: 62, dx: 8, dy: 3, opacity: 0.8 },
  { x: 104, y: 106, dx: -4, dy: 7, opacity: 0.6 },
  { x: 148, y: 106, dx: 6, dy: 6, opacity: 0.3 },
];

// The International GCSE's mark: a small certificate seal (a dotted outer edge that turns a little on
// hover, a ring, a tick and two ribbon tails), in violet.
function Seal() {
  return (
    <svg viewBox="0 0 48 56" className="h-12 w-auto shrink-0 text-accent" fill="none" aria-hidden="true">
      <path d="M17 36 13 53l5.5-3 3.5 5 3-17" className="fill-accent/15" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M31 36 35 53l-5.5-3-3.5 5-3-17" className="fill-accent/15" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <circle
        cx="24"
        cy="22"
        r="20"
        className="origin-center fill-white transition-transform duration-700 ease-out [transform-box:fill-box] group-hover/card:rotate-[24deg] motion-reduce:transition-none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="1.5 2.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="22" r="14.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="m18 22.5 4 4 8-8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The International GCSE header's fine engraved lines (concentric arcs, like a certificate's border),
// faint, on the right from 640px (the label needs the room below that); they drift slightly on hover.
function Engraving() {
  return (
    <svg
      viewBox="0 0 160 96"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[160px] sm:block text-accent/20 transition-transform duration-700 ease-out group-hover/card:-translate-x-2 motion-reduce:transition-none"
      fill="none"
      aria-hidden="true"
    >
      {[18, 30, 42, 54, 66, 78].map((r) => (
        <circle key={r} cx="150" cy="48" r={r} stroke="currentColor" strokeWidth="1" />
      ))}
    </svg>
  );
}

// The Online Academy's mark: the logo's eight dots in light violets, which drift apart a little on hover.
function DotCluster() {
  return (
    <svg viewBox="-12 -12 214 149" className="h-14 w-auto shrink-0 overflow-visible" aria-hidden="true">
      {DOTS.map((dot) => (
        <circle
          key={`${dot.x}-${dot.y}`}
          cx={dot.x}
          cy={dot.y}
          r="17"
          className="fill-accent transition-transform duration-500 ease-out group-hover/card:[transform:translate(var(--dx),var(--dy))] motion-reduce:transition-none"
          style={{ opacity: dot.opacity, "--dx": `${dot.dx}px`, "--dy": `${dot.dy}px` } as CSSProperties}
        />
      ))}
    </svg>
  );
}

// The International GCSE's breakdown: one slim bar split by the assessment weightings
// (parentsGcsePage.assessed.parts, from /qualifications). Each part is focusable and shows its label
// above it on hover or focus from 640px; below 640px the labels sit under the bar. Above the card's link
// (z-10), so hovering it shows the label rather than following the link.
function Breakdown() {
  const { headingStart, headingItalic, parts } = parentsGcsePage.assessed;
  return (
    <div className="relative z-10 mt-6">
      <p className="text-[12px] uppercase tracking-[0.25em] text-accent">
        {headingStart} {headingItalic}
      </p>
      <div className="mt-3 flex h-2.5 gap-1">
        {parts.map((part, i) => (
          <span
            key={part.title}
            tabIndex={0}
            role="img"
            aria-label={`${part.title}: ${part.weighting}%`}
            style={{ flexBasis: `${part.weighting}%` }}
            className={`group/seg relative h-full cursor-default rounded-full transition-colors duration-200 before:absolute before:inset-x-0 before:-inset-y-2.5 before:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 motion-reduce:transition-none ${
              i === 0 ? "bg-accent" : "bg-accent/35 hover:bg-accent/50"
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-full mb-2.5 hidden whitespace-nowrap rounded-md bg-dark px-2.5 py-1 text-[12px] leading-[1.4] text-white opacity-0 transition-opacity duration-200 group-hover/seg:opacity-100 group-focus-visible/seg:opacity-100 motion-reduce:transition-none sm:block ${
                i === 0 ? "left-0" : "right-0"
              }`}
            >
              {part.title} {part.weighting}%
            </span>
          </span>
        ))}
      </div>
      <ul aria-hidden="true" className="mt-2 flex list-none justify-between gap-4 p-0 text-[13px] leading-[1.4] text-ink/75 sm:hidden">
        {parts.map((part, i) => (
          <li key={part.title} className={i === 0 ? "" : "text-right"}>
            {part.title} {part.weighting}%
          </li>
        ))}
      </ul>
    </div>
  );
}

// /families' learning options as two "pathway" cards of equal weight, side by side from 1024px and
// stacked below: a header with each one's own mark (the International GCSE a certificate seal, "Awarded
// by OxfordAQA" and fine engraved lines; the Online Academy the logo's eight dots on a light tint), then
// the title, line, (the GCSE's assessment breakdown,) three ticked points and the button.
// The whole card is clickable through its one link, the button: its ::after covers the card (no nested
// links), and its focus ring and the card's violet border show where focus is. On hover the card lifts a
// little, its border turns violet and its mark moves slightly; none of the motion with reduced motion.
export default function ParentPathwayCards() {
  const { products } = parentsHome.options;
  return (
    <ul className="grid list-none grid-cols-1 gap-5 p-0 lg:grid-cols-2 lg:gap-6">
      {products.map((product: Product) => {
        const gcse = product.id === "international-gcse";
        return (
          <li
            key={product.id}
            className="group/card relative flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-[0_20px_40px_-28px_color-mix(in_srgb,var(--color-ink)_55%,transparent)] has-[a:focus-visible]:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div
              className={`relative flex h-24 items-center gap-4 overflow-hidden border-b border-ink/10 px-5 sm:px-8 xl:px-10 ${
                gcse ? "bg-white" : "bg-accent/[0.05]"
              }`}
            >
              {gcse ? (
                <>
                  <Seal />
                  <p className="relative text-[12px] uppercase tracking-[0.25em] text-accent">{product.label}</p>
                  <Engraving />
                </>
              ) : (
                <DotCluster />
              )}
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-8 xl:p-10">
              <h3 className="text-[28px] font-light leading-[1.2] tracking-[-0.01em] text-ink md:text-[34px]">{product.title}</h3>
              <p className="mt-3 text-[17px] leading-[1.6] text-ink/75">{product.text}</p>
              {gcse && <Breakdown />}
              <ul className="mt-6 list-none divide-y divide-ink/10 border-y border-ink/10 p-0">
                {product.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 py-3 text-[16px] leading-[1.4] text-ink">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                {/* The card's one link: its ::after covers the whole card. No arrow below 640px, so
                    "Explore the International GCSE" fits on one line. */}
                <Button
                  href={product.cta.href}
                  arrow
                  className="w-full after:absolute after:inset-0 after:content-[''] sm:w-auto max-sm:[&>svg]:hidden"
                >
                  {product.cta.label}
                </Button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
