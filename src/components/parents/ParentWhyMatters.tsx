import { Check } from "lucide-react";
import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";
import ParentAssessmentBar from "@/components/parents/ParentAssessmentBar";
import ParentReveal from "@/components/parents/ParentReveal";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import { parentsGcsePage } from "@/content/families";

// /families/international-gcse, "Why it matters for your child" (Cam, December 2026; it replaced the photo
// and accordion): on the light violet tint, two columns from 1024px (about 40/60), stacked below.
// Left: the eyebrow, heading, intro, three quick facts (small violet ticks) and "Enquire now" (International
// GCSE) – sticky from 1024px while the cards scroll past, inside the grid, so it stops at the section's
// end and never overlaps the next section. Right: six reason cards in an ordered list, two columns from
// 768px and one below – a small violet number, the heading (20px, 22px from 1024px, weight 400) and the
// text, all visible; white on the tint with a light border, lifting 4px with a violet border and a soft
// shadow on hover. "Real issues, real projects" adds the 60/40 assessment bar (ParentAssessmentBar). The
// left column and each card fade up once as they scroll in, the cards staggered (ParentReveal; nothing
// with reduced motion, and no lift either).
export default function ParentWhyMatters() {
  const { eyebrow, headingStart, headingItalic, intro, facts, cards } = parentsGcsePage.why;
  return (
    <section className="bg-accent/[0.06] py-section-tight">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-14 xl:gap-20">
        <div className="lg:sticky lg:top-24">
          <ParentReveal>
            <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} />
            <p className="mt-lead max-w-[560px] text-[17px] leading-[1.65] text-ink/75 md:text-[18px]">{intro}</p>
            <ul className="mt-7 list-none space-y-3 p-0">
              {facts.map((fact) => (
                <li key={fact} className="flex items-center gap-3 text-[16px] leading-[1.4] text-ink">
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>
            <EnquireButton interest="international-gcse" className="mt-8 w-full sm:w-auto" />
          </ParentReveal>
        </div>
        <ol className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:gap-5">
          {cards.map((card, i) => (
            <ParentReveal key={card.title} as="li" delay={(i % 2) * 90 + Math.floor(i / 2) * 70} className="flex">
              <div className="flex w-full flex-col rounded-2xl border border-accent/15 bg-white p-6 transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-[0_20px_40px_-28px_color-mix(in_srgb,var(--color-accent)_45%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:p-7">
                <span aria-hidden="true" className="text-[13px] font-medium tracking-[0.1em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[20px] font-normal leading-[1.3] text-ink lg:text-[22px]">{card.title}</h3>
                <p className="mt-2 text-[15.5px] leading-[1.6] text-ink/70">{card.text}</p>
                {"breakdown" in card && card.breakdown && <ParentAssessmentBar className="mt-auto pt-5" />}
              </div>
            </ParentReveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
