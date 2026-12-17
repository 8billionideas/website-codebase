import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsGcsePage } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsGcsePage.metaTitle,
  description: parentsGcsePage.metaDescription,
  alternates: { canonical: "/parents/international-gcse" },
};

const H2 = "text-balance text-[28px] font-light leading-[1.2] tracking-[-0.01em] text-ink md:text-[38px]";
const TEXT = "mt-lead max-w-[760px] text-[18px] leading-[1.6] text-ink/75";

// /parents/international-gcse: built from /qualifications for parents – short sections answering the
// questions families ask, then the closing enquiry band (the pop-up starts on "International GCSE").
export default function ParentsInternationalGcsePage() {
  const { whatIsIt, why, topics, assessed, howItWorks, fromHome, school } = parentsGcsePage;
  return (
    <div className="bg-paper">
      <ParentPageHero
        eyebrow={parentsGcsePage.eyebrow}
        headingStart={parentsGcsePage.headingStart}
        headingItalic={parentsGcsePage.headingItalic}
        lead={parentsGcsePage.lead}
      />

      <section className="pt-content pb-section">
        <Container>
          <h2 className={H2}>{whatIsIt.heading}</h2>
          <p className={TEXT}>{whatIsIt.text}</p>

          <h2 className={`mt-section ${H2}`}>{why.heading}</h2>
          <p className={TEXT}>{why.intro}</p>
          <ul className="mt-content grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
            {why.points.map((point) => (
              <li key={point.title} className="rounded-xl border border-ink/10 bg-white p-7">
                <h3 className="text-[20px] font-normal leading-[1.35] text-ink">{point.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-ink/75">{point.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-accent/[0.06] py-section">
        <Container>
          <h2 className={H2}>{topics.heading}</h2>
          <p className={TEXT}>{topics.text}</p>
          <h3 className="mt-content text-[12px] uppercase tracking-[0.25em] text-ink/70">{topics.themesLabel}</h3>
          <ul className="mt-4 flex list-none flex-wrap gap-2.5 p-0">
            {topics.themes.map((theme) => (
              <li key={theme} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-[15px] text-ink">
                {theme}
              </li>
            ))}
          </ul>
          <p className="mt-content text-[17px] text-ink/80">{topics.stepsLabel}:</p>
          <ol className="mt-3 flex list-none flex-wrap items-center gap-x-3 gap-y-2 p-0 text-[20px] font-light text-ink md:text-[24px]">
            {topics.steps.map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                {step}
                {index < topics.steps.length - 1 && (
                  <ArrowRight className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <h2 className={H2}>{assessed.heading}</h2>
          <p className={TEXT}>{assessed.text}</p>

          <h2 className={`mt-section ${H2}`}>{howItWorks.heading}</h2>
          <p className={TEXT}>{howItWorks.text}</p>
          <ul className="mt-content grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
            {howItWorks.projects.map((project) => (
              <li key={project.title} className="overflow-hidden rounded-xl border border-ink/10 bg-white">
                <div className="relative aspect-[3/2]">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: project.image.position }}
                  />
                </div>
                <div className="p-7 md:p-8">
                  <p className="text-[12px] uppercase tracking-[0.25em] text-ink/70">{project.eyebrow}</p>
                  <h3 className="mt-3 text-[24px] font-light leading-[1.25] text-ink">{project.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-ink/75">{project.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-accent/[0.06] py-section">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {[fromHome, school].map((item) => (
              <div key={item.heading}>
                <h2 className={H2}>{item.heading}</h2>
                <p className={TEXT}>{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ParentEnquiryBand />
    </div>
  );
}
