import type { Metadata } from "next";
import { Check } from "lucide-react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentCards from "@/components/parents/ParentCards";
import ParentLearningAreas from "@/components/parents/ParentLearningAreas";
import ParentSkills from "@/components/parents/ParentSkills";
import ParentHowItWorks from "@/components/parents/ParentHowItWorks";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsHome } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsHome.metaTitle,
  description: parentsHome.metaDescription,
  alternates: { canonical: "/parents" },
};

// /parents: the hero and trust strip, the International GCSE (navy), the Online Academy, the eight
// learning areas (light mint), the eight skills, How it works (navy) and the closing enquiry band.
// Text-led: no photos.
export default function ParentsPage() {
  const { hero, trust, gcse, onlineAcademy } = parentsHome;
  return (
    <>
      <ParentPageHero
        eyebrow={hero.eyebrow}
        headingStart={hero.headingStart}
        headingItalic={hero.headingItalic}
        lead={hero.lead}
        secondary={hero.secondaryCta}
      />

      {/* Trust strip: one row from 768px (thin dividers between), stacked below. */}
      <section className="bg-paper pb-section-tight" aria-label="About 8billionideas">
        <Container>
          <ul className="grid list-none grid-cols-1 border-y border-ink/10 p-0 md:grid-cols-3 md:divide-x md:divide-ink/10">
            {trust.map((item) => (
              <li
                key={item}
                className="border-ink/10 py-5 text-[16px] leading-[1.45] text-ink not-last:border-b md:border-b-0 md:px-6 md:py-6 md:first:pl-0 md:last:pr-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* The International GCSE: two columns from 1024px, stacked below. */}
      <section className="bg-ink py-section-tight">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-16">
          <div>
            <ParentSectionHeading
              eyebrow={gcse.eyebrow}
              headingStart={gcse.headingStart}
              headingItalic={gcse.headingItalic}
              lead={gcse.text}
              tone="dark"
            />
            <Button href={gcse.cta.href} aria-label={gcse.cta.ariaLabel} arrow className="mt-8 w-full sm:w-auto">
              {gcse.cta.label}
            </Button>
          </div>
          <ul className="list-none divide-y divide-white/10 border-y border-white/10 p-0">
            {gcse.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-4 py-4 text-[18px] leading-[1.4] text-white">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-on-dark/15">
                  <Check className="h-4 w-4 text-accent-on-dark" strokeWidth={2} aria-hidden="true" />
                </span>
                {fact}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* The Online Academy. */}
      <section className="bg-paper py-section-tight">
        <Container>
          <ParentSectionHeading
            eyebrow={onlineAcademy.eyebrow}
            headingStart={onlineAcademy.headingStart}
            headingItalic={onlineAcademy.headingItalic}
            lead={onlineAcademy.text}
          />
          <div className="mt-content">
            <ParentCards cards={onlineAcademy.cards} />
          </div>
          <Button
            href={onlineAcademy.cta.href}
            aria-label={onlineAcademy.cta.ariaLabel}
            arrow
            className="mt-content w-full sm:w-auto"
          >
            {onlineAcademy.cta.label}
          </Button>
        </Container>
      </section>

      <ParentLearningAreas tone="mint" />

      <ParentSkills tone="paper" />

      <ParentHowItWorks />

      <ParentEnquiryBand />
    </>
  );
}
