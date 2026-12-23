"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useParentEnquiry } from "@/components/parents/ParentEnquiryProvider";
import type { ParentFamilyCard } from "@/content/families";
import { FAMILIES_CONTACT_HREF, FAMILIES_ENQUIRY_FORM_ENABLED } from "@/lib/site-config";

// Each card's place in the layout and its one variation (Cam, December 2026): 0 and 3 are wide (60% from
// 1024px, the image on the left, 60% of the card: the narrow card beside it sets the row's height, so a
// narrower image would be a tall, zoomed-in crop), 1 and 2 narrow (40%, the image on top). Learning alongside school has
// a thin violet rule across its top; International families has its text on a plum panel.
const LAYOUT = [
  { wide: true, rule: false, plum: false },
  { wide: false, rule: true, plum: false },
  { wide: false, rule: false, plum: true },
  { wide: true, rule: false, plum: false },
];

// /families' "Learning that works for your family": four cards in an asymmetric grid from 1024px (row 1
// wide + narrow, row 2 narrow + wide, on five columns: 3 + 2, 2 + 3), two equal columns from 768px and
// one below; from 1024px both rows are the same height, so the wide cards' images match. Each has an image area (parentsHome.forFamilies.cards[].image, or a light violet placeholder
// with the card's name until there's one) and its heading and line.
// The whole card is clickable through its one link or button (inside the heading; its ::after covers the
// card), named by ariaLabel: three link to a page, International families opens the enquiry pop-up with
// "Not sure yet". Hover (about 200ms): the card lifts 3px with a soft shadow and a violet border, the image
// zooms gently to 1.03 (400ms) and a small violet arrow slides in beside the heading (shown all the time on touch
// screens); keyboard focus gives the same border and arrow with a focus ring. No movement with reduced
// motion.
export default function ParentFamilyCards({
  cards,
}: {
  cards: ParentFamilyCard[];
}) {
  const openEnquiry = useParentEnquiry();
  return (
    <ul className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-5 lg:gap-5">
      {cards.map((card, i) => {
        const { wide, rule, plum } = LAYOUT[i] ?? LAYOUT[1];
        const arrow = (
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.5}
            className={`ml-2 inline-block h-5 w-5 -translate-x-1.5 align-[-0.15em] opacity-0 transition-[opacity,translate] duration-200 ease-out group-hover/card:translate-x-0 group-hover/card:opacity-100 group-has-[:focus-visible]/card:translate-x-0 group-has-[:focus-visible]/card:opacity-100 motion-reduce:translate-x-0 motion-reduce:transition-none [@media(hover:none)]:translate-x-0 [@media(hover:none)]:opacity-100 ${
              plum ? "text-accent-on-dark" : "text-accent"
            }`}
          />
        );
        // The heading's last word and the arrow stay together, so the arrow never wraps onto a line alone.
        const words = card.title.split(" ");
        const label = (
          <>
            {words.slice(0, -1).join(" ")}{" "}
            <span className="whitespace-nowrap">
              {words[words.length - 1]}
              {arrow}
            </span>
          </>
        );
        // While the enquiry form is off, a card that opened it links to /families/contact.
        const href = card.href ?? (FAMILIES_ENQUIRY_FORM_ENABLED ? undefined : FAMILIES_CONTACT_HREF);
        const target =
          "text-left after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none";
        return (
          <li
            key={card.title}
            className={`group/card relative flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white transition-[translate,box-shadow,border-color] duration-200 ease-out hover:-translate-y-[3px] hover:border-accent hover:shadow-[0_18px_36px_-24px_color-mix(in_srgb,var(--color-ink)_50%,transparent)] has-[:focus-visible]:border-accent has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-accent/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
              wide ? "lg:col-span-3 lg:flex-row" : "lg:col-span-2"
            }`}
          >
            {rule && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-[1] h-0.5 bg-accent"
              />
            )}
            <div
              className={`relative aspect-[3/2] w-full shrink-0 overflow-hidden ${
                wide
                  ? "lg:aspect-auto lg:min-h-[280px] lg:w-[60%]"
                  : "lg:aspect-[16/10]"
              }`}
            >
              {card.image ? (
                // sizes allow for the wide cards' tall slot from 1024px, where the image is scaled to the
                // slot's height and so is wider than it.
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes={
                    wide
                      ? "(min-width: 1024px) 640px, (min-width: 768px) 46vw, 90vw"
                      : "(min-width: 1200px) 440px, (min-width: 1024px) 37vw, (min-width: 768px) 46vw, 90vw"
                  }
                  style={{ objectPosition: card.image.position }}
                  className="object-cover transition-transform duration-400 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
                />
              ) : (
                // Placeholder until there's an approved image: the light violet tint and the card's name.
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end bg-accent/[0.09] p-5 md:p-6"
                >
                  <span className="text-[12px] uppercase tracking-[0.25em] text-accent">
                    {card.title}
                  </span>
                </div>
              )}
            </div>
            <div
              className={`flex flex-1 flex-col p-5 md:p-6 ${wide ? "lg:justify-center" : "lg:p-7"} ${plum ? "bg-ink" : ""}`}
            >
              <h3
                className={`text-[22px] font-light leading-[1.25] tracking-[-0.01em] md:text-[24px] ${plum ? "text-white" : "text-ink"}`}
              >
                {href ? (
                  <Link
                    href={href}
                    aria-label={card.ariaLabel}
                    className={target}
                  >
                    {label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-label={card.ariaLabel}
                    aria-haspopup="dialog"
                    onClick={(event) =>
                      openEnquiry(event.currentTarget, card.enquire)
                    }
                    className={`cursor-pointer ${target}`}
                  >
                    {label}
                  </button>
                )}
              </h3>
              <p
                className={`mt-2 max-w-[440px] text-[15px] leading-[1.6] md:text-[16px] ${plum ? "text-white/80" : "text-ink/70"}`}
              >
                {card.text}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
