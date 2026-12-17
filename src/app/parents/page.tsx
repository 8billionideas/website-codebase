import type { Metadata } from "next";
import HeroFrame, { HERO_HEADING, HERO_LEAD } from "@/components/sections/HeroFrame";
import CriticalCurriculum from "@/components/sections/CriticalCurriculum";
import SkillsFramework from "@/components/sections/SkillsFramework";
import QualificationSection from "@/components/sections/QualificationSection";
import BookDemoSection from "@/components/shared/BookDemoSection";
import EnquireButton from "@/components/parents/EnquireButton";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import Button from "@/components/ui/Button";
import { parentHowItWorks, parentPillars, parentQualification, parentsHome } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsHome.metaTitle,
  description: parentsHome.metaDescription,
  alternates: { canonical: "/parents" },
};

// /parents: the schools homepage's sections, in the same order, with parent copy – the hero, the
// pillars carousel and skills (the Online Academy), the qualification section (the International
// GCSE), then "How it works" (the schools' closing band) and the closing enquiry band.
export default function ParentsPage() {
  const { headingStart, headingItalic, lead, primaryCta, secondaryCta, skills, skillsCta } = parentsHome;
  return (
    <>
      <HeroFrame>
        <h1 className={HERO_HEADING}>
          {headingStart} <em className="text-accent">{headingItalic}</em>
        </h1>
        <p className={HERO_LEAD}>{lead}</p>
        <div className="mt-8 flex flex-col gap-3 md:flex-row">
          <EnquireButton className="w-full md:w-auto">{primaryCta}</EnquireButton>
          <Button href={secondaryCta.href} variant="outline-dark" className="w-full md:w-auto">
            {secondaryCta.label}
          </Button>
        </div>
      </HeroFrame>

      <CriticalCurriculum id="online-academy" carousel={{ copy: parentPillars, hideComingSoon: true }} />

      <SkillsFramework copy={skills}>
        <Button href={skillsCta.href} arrow>
          {skillsCta.label}
        </Button>
      </SkillsFramework>

      <QualificationSection copy={parentQualification} />

      <BookDemoSection copy={parentHowItWorks} action={<EnquireButton className="w-full sm:w-auto" />} />

      <ParentEnquiryBand />
    </>
  );
}
