import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import HeroFrame, { HERO_HEADING, HERO_LEAD } from "@/components/sections/HeroFrame";
import CriticalCurriculum from "@/components/sections/CriticalCurriculum";
import HowLearningWorks from "@/components/sections/HowLearningWorks";
import Progression from "@/components/sections/Progression";
import Faq from "@/components/sections/Faq";
import QualificationSection from "@/components/sections/QualificationSection";
import LessonExplorer from "@/components/curriculum/LessonExplorer";
import BookDemoSection from "@/components/shared/BookDemoSection";
import EnquireButton from "@/components/parents/EnquireButton";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentHowItWorks, parentPillars, parentQualification, parentsOnlineAcademyPage } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsOnlineAcademyPage.metaTitle,
  description: parentsOnlineAcademyPage.metaDescription,
  alternates: { canonical: "/parents/online-academy" },
};

// /parents/online-academy: the schools homepage and /curriculum sections, with parent copy – the
// hero, the six pillars, learning from home ("How learning works"), the skills progression, the
// Lesson Explorer, common questions, the qualification section, "How it works" and the closing band.
export default function ParentsOnlineAcademyPage() {
  const { headingStart, headingItalic, lead, learningFromHome, progression, lessonExplorer, faq } =
    parentsOnlineAcademyPage;
  return (
    <>
      <HeroFrame>
        <h1 className={HERO_HEADING}>
          {headingStart} <em className="text-accent">{headingItalic}</em>
        </h1>
        <p className={HERO_LEAD}>{lead}</p>
        <div className="mt-8">
          <EnquireButton className="w-full md:w-auto" />
        </div>
      </HeroFrame>

      {/* An ink band follows, so the carousel keeps its bottom padding. */}
      <CriticalCurriculum id="what-your-child-learns" padBottom carousel={{ copy: parentPillars, hideComingSoon: true }} />

      <HowLearningWorks copy={learningFromHome} />

      <Progression copy={progression} />

      <div className="h-px w-full bg-ink/[0.08]" aria-hidden="true" />

      {/* The /curriculum Lesson Explorer, with the six pillars; its "Get in touch" links open the
          enquiry pop-up. */}
      <div className="bg-paper py-section">
        <Container>
          <LessonExplorer heading={lessonExplorer} hideComingSoonPillars parents />
        </Container>
      </div>

      <Faq headline={faq.heading} faqs={faq.items} includeSchema={false} tone="surface" />

      <QualificationSection copy={parentQualification} />

      <BookDemoSection copy={parentHowItWorks} action={<EnquireButton className="w-full sm:w-auto" />} />

      <ParentEnquiryBand />
    </>
  );
}
