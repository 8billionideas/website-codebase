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
import ParentSteps from "@/components/parents/ParentSteps";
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

      {/* How learning works: three steps (ParentSteps). The hero's "How it works" button jumps here. */}
      <section id={howLearning.id} className="scroll-mt-20 bg-accent/[0.06] py-section">
        <Container>
          <ParentSectionHeading
            headingStart={howLearning.headingStart}
            headingItalic={howLearning.headingItalic}
            lead={howLearning.lead}
          />
          <ParentSteps steps={howLearning.steps} />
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
