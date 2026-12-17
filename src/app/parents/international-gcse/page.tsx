import type { Metadata } from "next";
import QualificationsHero from "@/components/gcse/QualificationsHero";
import WhySchoolsChooseIt from "@/components/gcse/WhySchoolsChooseIt";
import HowQualificationWorks from "@/components/gcse/HowQualificationWorks";
import ProjectThemes from "@/components/gcse/ProjectThemes";
import PlatformBand from "@/components/shared/PlatformBand";
import EnquireButton from "@/components/parents/EnquireButton";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { gcse } from "@/content/gcse";
import { parentsGcsePage } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsGcsePage.metaTitle,
  description: parentsGcsePage.metaDescription,
  alternates: { canonical: "/parents/international-gcse" },
};

// /parents/international-gcse: the /qualifications sections, in the same style and order, with
// parent copy – the hero, why it matters, the two projects and how they're assessed, the clickable
// project themes with the individual and group projects, the platform, then the closing enquiry band.
export default function ParentsInternationalGcsePage() {
  const { hero, why, qualification, projectThemes, platform } = parentsGcsePage;
  return (
    <>
      <QualificationsHero
        eyebrow={hero.eyebrow}
        headingLine1={hero.headingLine1}
        headingLine2={hero.headingLine2}
        subline={hero.subline}
        action={<EnquireButton className="w-full md:w-auto" />}
      />

      <WhySchoolsChooseIt copy={why} />

      <div className="h-px w-full bg-ink/[0.08]" aria-hidden="true" />

      <HowQualificationWorks copy={qualification} />

      {/* A navy header band (so no divider above) and the two project rows. */}
      <ProjectThemes copy={projectThemes} />

      {/* The /qualifications platform band (its image and band colour). */}
      <PlatformBand
        background="#010e2a"
        eyebrow={platform.eyebrow}
        headingLine1={platform.headingLine1}
        headingLine2={platform.headingLine2}
        body={platform.body}
        audiences={gcse.platform.audiences}
        image={gcse.platform.image}
      />

      {/* Two dark sections: the thin divider /qualifications uses between them. */}
      <div className="h-px w-full bg-ink" aria-hidden="true">
        <div className="h-full bg-white/10" />
      </div>

      <ParentEnquiryBand />
    </>
  );
}
