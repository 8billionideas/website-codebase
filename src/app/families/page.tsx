import type { Metadata } from "next";
import { Check } from "lucide-react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentCards from "@/components/parents/ParentCards";
import ParentLearningAreas from "@/components/parents/ParentLearningAreas";
import ParentSkills from "@/components/parents/ParentSkills";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsHome } from "@/content/families";
import { aboutMission } from "@/content/about";

// The mission's final phrase ("to change the world"), italic here; the full stop stays upright.
const missionEnd = aboutMission.headingEnd.replace(/\.$/, "");

export const metadata: Metadata = {
  title: parentsHome.metaTitle,
  description: parentsHome.metaDescription,
  alternates: { canonical: "/families" },
};

// /families: the hero and our mission, the International GCSE (navy), the Online Academy, the eight
// learning areas (light mint, the logo's dots), the eight skills (flip cards) and the closing enquiry band.
// The hero has the page's one photo.
export default function ParentsPage() {
  const { hero, gcse, onlineAcademy } = parentsHome;
  return (
    <>
      <ParentPageHero
        eyebrow={hero.eyebrow}
        headingStart={hero.headingStart}
        headingItalic={hero.headingItalic}
        lead={hero.lead}
        secondary={hero.secondaryCta}
        tags={hero.tags}
        image={hero.image}
      />

      {/* Our mission, word for word from /about (aboutMission), in place of the trust strip (December
          2026): a slim transition section between the hero and the International GCSE – the eyebrow in a
          quarter-width column, the line in the other three quarters at card-heading size, left-aligned
          with a thin violet rule beside it and its final phrase in italic violet. Stacked below 768px.
          Paper, no box or dividers, and less padding than the sections around it (py-content). */}
      <section className="bg-paper py-content" aria-labelledby="our-mission">
        <Container>
          <div className="grid grid-cols-1 gap-eyebrow md:grid-cols-4 md:gap-8">
            <p className="text-[12px] uppercase tracking-[0.25em] text-accent md:pt-1">{aboutMission.eyebrow}</p>
            <h2
              id="our-mission"
              className="max-w-[720px] border-l-2 border-accent pl-5 text-balance text-[22px] font-light leading-[1.35] tracking-[-0.01em] text-ink md:col-span-3 md:pl-6 md:text-[28px]"
            >
              {aboutMission.headingStart} {aboutMission.headingItalic}{" "}
              <em className="text-accent">{missionEnd}</em>.
            </h2>
          </div>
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

      <ParentLearningAreas tone="mint" variant="dots" />

      <ParentSkills tone="paper" />

      <ParentEnquiryBand />
    </>
  );
}
