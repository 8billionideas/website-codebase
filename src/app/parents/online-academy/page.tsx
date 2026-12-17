import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentCards from "@/components/parents/ParentCards";
import ParentSkills from "@/components/parents/ParentSkills";
import ParentHowItWorks from "@/components/parents/ParentHowItWorks";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsOnlineAcademyPage } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsOnlineAcademyPage.metaTitle,
  description: parentsOnlineAcademyPage.metaDescription,
  alternates: { canonical: "/parents/online-academy" },
};

// /parents/online-academy: the hero, who it's for, how learning works (light mint), the eight skills,
// a route to a qualification (navy), FAQs, How it works (navy) and the closing enquiry band
// ("Interested in" set to the Online Academy). Text-led: no photos.
export default function ParentsOnlineAcademyPage() {
  const { hero, whoFor, howLearning, qualification, faq } = parentsOnlineAcademyPage;
  return (
    <>
      <ParentPageHero
        eyebrow={hero.eyebrow}
        headingStart={hero.headingStart}
        headingItalic={hero.headingItalic}
        lead={hero.lead}
        secondary={hero.secondaryCta}
      />

      <section className="bg-paper pt-content pb-section">
        <Container>
          <ParentSectionHeading headingStart={whoFor.headingStart} headingItalic={whoFor.headingItalic} />
          <div className="mt-content">
            <ParentCards cards={whoFor.cards} columns={3} />
          </div>
        </Container>
      </section>

      {/* The hero's "How it works" button jumps here. */}
      <section id={howLearning.id} className="scroll-mt-20 bg-accent/[0.06] py-section">
        <Container>
          <ParentSectionHeading headingStart={howLearning.headingStart} headingItalic={howLearning.headingItalic} />
          <div className="mt-content">
            <ParentCards cards={howLearning.cards} columns={3} />
          </div>
        </Container>
      </section>

      <ParentSkills tone="paper" />

      <section className="bg-ink py-section">
        <Container>
          <ParentSectionHeading
            eyebrow={qualification.eyebrow}
            headingStart={qualification.headingStart}
            headingItalic={qualification.headingItalic}
            lead={qualification.text}
            tone="dark"
          />
          <Button href={qualification.cta.href} aria-label={qualification.cta.ariaLabel} arrow className="mt-8 w-full sm:w-auto">
            {qualification.cta.label}
          </Button>
        </Container>
      </section>

      <Faq headline={faq.heading} faqs={faq.items} tone="surface" />

      <ParentHowItWorks />

      <ParentEnquiryBand />
    </>
  );
}
