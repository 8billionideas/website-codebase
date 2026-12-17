import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentCards from "@/components/parents/ParentCards";
import ParentThemeCards from "@/components/parents/ParentThemeCards";
import ParentHowItWorks from "@/components/parents/ParentHowItWorks";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { gcse } from "@/content/gcse";
import { PILLARS, type PillarName } from "@/content/curriculumMapping";
import { parentsGcsePage } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsGcsePage.metaTitle,
  description: parentsGcsePage.metaDescription,
  alternates: { canonical: "/parents/international-gcse" },
};

// /qualifications' project themes and example research questions, in its order.
const themes = [...gcse.projectThemes.pillars].sort(
  (x, y) => PILLARS.indexOf(x.name as PillarName) - PILLARS.indexOf(y.name as PillarName)
);

// /parents/international-gcse: the hero, why it matters, how the qualification works (navy), the
// project themes, how it's assessed (light mint), studying from home, FAQs, How it works (navy) and the
// closing enquiry band ("Interested in" set to the International GCSE). Text-led: no photos.
export default function ParentsInternationalGcsePage() {
  const { hero, why, qualification, topics, assessed, fromHome, faq } = parentsGcsePage;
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
          <ParentSectionHeading headingStart={why.headingStart} headingItalic={why.headingItalic} />
          <div className="mt-content">
            <ParentCards cards={why.cards} />
          </div>
        </Container>
      </section>

      {/* The hero's "How it works" button jumps here. */}
      <section id={qualification.id} className="scroll-mt-20 bg-ink py-section">
        <Container>
          <ParentSectionHeading headingStart={qualification.headingStart} headingItalic={qualification.headingItalic} tone="dark" />
          <div className="mt-content grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {qualification.projects.map((project) => (
              <div key={project.label} className="rounded-xl border border-white/15 bg-white/[0.04] p-7 md:p-8">
                <p className="text-[12px] uppercase tracking-[0.25em] text-accent">{project.label}</p>
                <h3 className="mt-3 text-[26px] font-light leading-[1.2] text-white md:text-[30px]">{project.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-white/80">{project.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-section">
        <Container>
          <ParentSectionHeading
            eyebrow={topics.eyebrow}
            headingStart={topics.headingStart}
            headingItalic={topics.headingItalic}
            lead={topics.lead}
          />
          <div className="mt-content">
            <ParentThemeCards themes={themes} questionLabel={topics.questionLabel} />
          </div>
        </Container>
      </section>

      <section className="bg-accent/[0.06] py-section">
        <Container>
          <ParentSectionHeading headingStart={assessed.headingStart} headingItalic={assessed.headingItalic} lead={assessed.text} />
          <ul className="mt-content grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
            {assessed.points.map((point) => (
              <li key={point.title} className="rounded-xl border border-ink/10 bg-white p-6 transition-colors duration-200 hover:border-accent">
                <h3 className="text-[19px] font-normal leading-[1.3] text-ink">{point.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink/70">{point.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-paper py-section">
        <Container>
          <ParentSectionHeading
            eyebrow={fromHome.eyebrow}
            headingStart={fromHome.headingStart}
            headingItalic={fromHome.headingItalic}
            lead={fromHome.text}
          />
        </Container>
      </section>

      <Faq headline={faq.heading} faqs={faq.items} tone="surface" />

      <ParentHowItWorks />

      <ParentEnquiryBand />
    </>
  );
}
