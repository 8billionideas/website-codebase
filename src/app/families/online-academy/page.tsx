import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentWhoFor from "@/components/parents/ParentWhoFor";
import ParentLearningAreas from "@/components/parents/ParentLearningAreas";
import ParentSkills from "@/components/parents/ParentSkills";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import ParentTimeline from "@/components/parents/ParentTimeline";
import { parentsOnlineAcademyPage } from "@/content/families";

export const metadata: Metadata = {
  title: parentsOnlineAcademyPage.metaTitle,
  description: parentsOnlineAcademyPage.metaDescription,
  alternates: { canonical: "/families/online-academy" },
};

// /families/online-academy: the hero (full height, a violet shape until it has a photo), who it's for (the
// "Why it matters" layout with a "Which sounds most like you?" picker, ParentWhoFor), how learning works
// (light violet tint, three steps with outlined numerals), the eight learning areas (tiles that open a
// panel), the eight skills (flip cards), a route to a qualification (plum, with the progression staircase), FAQs and the closing enquiry band ("Interested
// in" set to the Online Academy).
export default function ParentsOnlineAcademyPage() {
  const { hero, howLearning, qualification, faq } = parentsOnlineAcademyPage;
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

      <ParentWhoFor />

      {/* How learning works: three steps in equal columns from 860px, one column below. Each has its
          number as a large outlined numeral (light violet stroke, filled violet on hover or focus within),
          a thin rail with a violet dot at its start (a violet line draws along it on hover or focus within),
          then the heading and text. The hero's "How it works" button jumps here. */}
      <section id={howLearning.id} className="scroll-mt-20 bg-accent/[0.06] py-section">
        <Container>
          <ParentSectionHeading
            headingStart={howLearning.headingStart}
            headingItalic={howLearning.headingItalic}
            lead={howLearning.lead}
          />
          <ol className="mt-content grid list-none grid-cols-1 gap-11 p-0 min-[860px]:grid-cols-3 min-[860px]:gap-0">
            {howLearning.steps.map((step, i) => (
              <li key={step.title} className="group min-[860px]:pr-9">
                <p
                  className="text-[88px] font-light leading-none text-transparent transition-[color,-webkit-text-stroke-color] duration-[400ms] ease-out [-webkit-text-stroke:1px_var(--color-accent-on-dark)] group-focus-within:text-accent group-focus-within:[-webkit-text-stroke-color:var(--color-accent)] group-hover:text-accent group-hover:[-webkit-text-stroke-color:var(--color-accent)] motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div aria-hidden="true" className="relative mt-[22px] h-px bg-ink/10">
                  <span className="absolute -top-1 left-0 h-[9px] w-[9px] rounded-full bg-accent" />
                  <span className="absolute inset-y-0 left-0 w-0 bg-accent transition-[width] duration-[600ms] ease-out group-focus-within:w-full group-hover:w-full motion-reduce:transition-none" />
                </div>
                <h3 className="mt-7 text-[24px] font-normal leading-[1.25] text-ink">{step.title}</h3>
                <p className="mt-3 max-w-[420px] text-[16px] leading-[1.65] text-ink/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ParentLearningAreas tone="paper" variant="tiles" id="learning-areas" />

      <ParentSkills tone="mint" />

      <section className="bg-ink py-section-tight">
        <Container>
          <ParentSectionHeading
            eyebrow={qualification.eyebrow}
            headingStart={qualification.headingStart}
            headingItalic={qualification.headingItalic}
            lead={qualification.text}
            tone="dark"
          />
          {/* The progression staircase (DRAFT – confirm with the team). */}
          <ParentTimeline />
          <Button href={qualification.cta.href} aria-label={qualification.cta.ariaLabel} arrow className="mt-content w-full sm:w-auto">
            {qualification.cta.label}
          </Button>
        </Container>
      </section>

      <Faq headline={faq.heading} faqs={faq.items} tone="surface" spacing="tight" />

      <ParentEnquiryBand />
    </>
  );
}
