import type { Metadata } from "next";
import { Check } from "lucide-react";
import Container from "@/components/layout/Container";
import { LogoMark } from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentCards from "@/components/parents/ParentCards";
import ParentLearningAreas from "@/components/parents/ParentLearningAreas";
import ParentSkills from "@/components/parents/ParentSkills";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsHome } from "@/content/parents";
import { aboutMission } from "@/content/about";

// The mission's final phrase ("to change the world"), italic here; the full stop stays upright.
const missionEnd = aboutMission.headingEnd.replace(/\.$/, "");

export const metadata: Metadata = {
  title: parentsHome.metaTitle,
  description: parentsHome.metaDescription,
  alternates: { canonical: "/parents" },
};

// /parents: the hero and our mission, the International GCSE (navy), the Online Academy, the eight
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
        image={hero.image}
      />

      {/* Our mission, word for word from /about (aboutMission), in place of the trust strip (December
          2026): a centred statement – the logo's dots, the eyebrow, then the line in the heading style
          with its final phrase in italic violet. Paper, section-tight spacing, no rules or box. */}
      <section className="bg-paper py-section-tight" aria-labelledby="our-mission">
        <Container>
          <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
            <LogoMark className="h-7 w-auto md:h-8" />
            <p className="mt-5 text-[12px] uppercase tracking-[0.25em] text-accent">{aboutMission.eyebrow}</p>
            <h2
              id="our-mission"
              className="mt-eyebrow text-balance text-[28px] font-light leading-[1.25] tracking-[-0.01em] text-ink md:text-[44px]"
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
