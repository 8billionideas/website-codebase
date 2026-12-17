import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Container from "@/components/layout/Container";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSteps from "@/components/parents/ParentSteps";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsOnlineAcademyPage } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsOnlineAcademyPage.metaTitle,
  description: parentsOnlineAcademyPage.metaDescription,
  alternates: { canonical: "/parents/online-academy" },
};

const H2 = "text-balance text-[28px] font-light leading-[1.2] tracking-[-0.01em] text-ink md:text-[38px]";
const TEXT = "mt-lead max-w-[760px] text-[18px] leading-[1.6] text-ink/75";

// /parents/online-academy: one 8billionideas offering, from the partner pages' content with everything
// partner-specific taken out – short sections, a short FAQ, then the closing enquiry band (the pop-up
// starts on "Online Academy").
export default function ParentsOnlineAcademyPage() {
  const { whatIsIt, homeLearning, experience, support, curriculum, qualifications, getStarted, faq } =
    parentsOnlineAcademyPage;
  return (
    <div className="bg-paper">
      <ParentPageHero
        eyebrow={parentsOnlineAcademyPage.eyebrow}
        headingStart={parentsOnlineAcademyPage.headingStart}
        headingItalic={parentsOnlineAcademyPage.headingItalic}
        lead={parentsOnlineAcademyPage.lead}
      />

      <section className="pt-content pb-section">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {[whatIsIt, homeLearning].map((item) => (
              <div key={item.heading}>
                <h2 className={H2}>{item.heading}</h2>
                <p className={TEXT}>{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-accent/[0.06] py-section">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className={H2}>{experience.heading}</h2>
              <ul className="mt-lead flex list-none flex-col gap-3.5 p-0">
                {experience.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[18px] leading-[1.55] text-ink/80">
                    <span className="mt-[4px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/20">
                      <Check className="h-3.5 w-3.5 text-ink" strokeWidth={2} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={H2}>{support.heading}</h2>
              <p className={TEXT}>{support.text}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <h2 className={H2}>{curriculum.heading}</h2>
          <p className={TEXT}>{curriculum.intro}</p>
          <ul className="mt-content grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {curriculum.pillars.map((pillar) => (
              <li key={pillar.name} className="rounded-xl border border-ink/10 bg-white p-7">
                <h3 className="text-[20px] font-normal leading-[1.35] text-ink">{pillar.name}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-ink/75">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-accent/[0.06] py-section">
        <Container>
          <h2 className={H2}>{qualifications.heading}</h2>
          <p className={TEXT}>{qualifications.text}</p>
          <p className="mt-6">
            <Link
              href={qualifications.href}
              className="group inline-flex items-center gap-2 text-[17px] font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
            >
              {qualifications.link}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </p>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <h2 className={H2}>{getStarted.heading}</h2>
          <ParentSteps className="mt-content" />
        </Container>
      </section>

      <Faq headline={faq.heading} faqs={faq.items} includeSchema={false} tone="surface" />

      <ParentEnquiryBand />
    </div>
  );
}
