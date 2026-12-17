import type { Metadata } from "next";
import QualificationsHero from "@/components/gcse/QualificationsHero";
import { gcse, SHOW_GCSE_QUOTE } from "@/content/gcse";
import GettingStarted from "@/components/gcse/GettingStarted";
import WhySchoolsChooseIt from "@/components/gcse/WhySchoolsChooseIt";
import CurriculumFitSection from "@/components/gcse/CurriculumFitSection";
import HowQualificationWorks from "@/components/gcse/HowQualificationWorks";
import ReadyToDeliver from "@/components/gcse/ReadyToDeliver";
import ProjectThemes from "@/components/gcse/ProjectThemes";
import QuoteBreak from "@/components/gcse/QuoteBreak";
import DemoTrigger from "@/components/demo/DemoTrigger";
import QuoteBand from "@/components/shared/QuoteBand";
import PlatformBand from "@/components/shared/PlatformBand";
import { withCriticalCurriculum } from "@/components/shared/CriticalCurriculumName";

export const metadata: Metadata = {
  title: "OxfordAQA International GCSE Global Skills Projects | 8billionideas",
  description:
    "A real qualification built on real projects, developed with OxfordAQA and delivered by 8billionideas.",
  alternates: { canonical: "/qualifications" },
};


function RequestDemoButton({ className = "" }: { className?: string }) {
  return (
    <DemoTrigger trackingLocation="gcse_hero" appearance="button" className={`w-full md:w-auto ${className}`}>
      Request a demo
    </DemoTrigger>
  );
}

export default function GcsePage() {
  const { hero, platform } = gcse;

  return (
    <>
      {/* 01. Hero */}
      <QualificationsHero
        eyebrow={hero.eyebrow}
        headingLine1={hero.headingLine1}
        headingLine2={hero.headingLine2}
        subline={withCriticalCurriculum(hero.subline)}
        action={<RequestDemoButton />}
        launchDate={hero.launchDate}
      />

      {/* 02. Curriculum fit */}
      <CurriculumFitSection />

      {/* Quote band (the homepage band's component). Photo and navy, so no divider either side. */}
      <QuoteBand
        quote="When we introduced the Global Skills Project at DBS Emirates Hills, the response from parents and students was incredible. Families immediately understood the value of developing these essential skills while working towards a recognised GCSE. With the large majority of our Year 9 students signing up to complete the GCSE qualification, the enthusiasm has been overwhelming. Seeing students so engaged in their learning, exploring their own interests has been fantastic. Our collaboration with 8billionideas, alongside their resources and hands-on support, helped us move quickly from the initial idea to launching the qualification, bringing our vision to life in a short space of time."
        name="Julia Maltby"
        role="Deputy Head of Secondary, DBS Emirates Hills"
      />

      {/* 03. How the qualification works */}
      <HowQualificationWorks />

      {/* Project themes: a navy header band (so no divider above) and two project rows. */}
      <ProjectThemes />

      {/* 04. Ready to deliver */}
      <ReadyToDeliver />

      {/* SECTION 05: quote break (PLACEHOLDER quote, see SHOW_GCSE_QUOTE in src/content/gcse.ts).
          When it's switched off, a thin divider separates the two dark sections (04 and 06). */}
      {SHOW_GCSE_QUOTE ? (
        <QuoteBreak />
      ) : (
        <div className="h-px w-full bg-ink" aria-hidden="true">
          <div className="h-full bg-white/10" />
        </div>
      )}

      {/* 06. The platform (shared with /curriculum's lesson platform band). Band colour
          sampled from the annotated image's left and right edges (#010e2a). */}
      <PlatformBand
        background="#010e2a"
        eyebrow={platform.eyebrow}
        headingLine1={platform.headingLine1}
        headingLine2={platform.headingLine2}
        body={platform.body}
        audiences={platform.audiences}
        image={platform.image}
      >
        {platform.showPlatformVideo && (
          <div className="mt-10">
            <DemoTrigger trackingLocation="gcse_platform" appearance="button" arrow={false}>
              See the platform
            </DemoTrigger>
            <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl border-2 border-accent/40 bg-white/5" />
          </div>
        )}
      </PlatformBand>

      {/* 07. Getting started */}
      <GettingStarted />

      <div className="h-px w-full bg-ink/[0.08]" aria-hidden="true" />

      {/* 09. Why schools choose it */}
      <WhySchoolsChooseIt />
    </>
  );
}
