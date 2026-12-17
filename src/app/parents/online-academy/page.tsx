import type { Metadata } from "next";
import { Globe, GraduationCap, House, Sparkles, type LucideIcon } from "lucide-react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentLearningAreas from "@/components/parents/ParentLearningAreas";
import ParentSkills from "@/components/parents/ParentSkills";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsOnlineAcademyPage } from "@/content/parents";

// Who it's for: the four cards' icons.
const WHO_ICONS: Record<string, LucideIcon> = { Globe, GraduationCap, House, Sparkles };

export const metadata: Metadata = {
  title: parentsOnlineAcademyPage.metaTitle,
  description: parentsOnlineAcademyPage.metaDescription,
  alternates: { canonical: "/parents/online-academy" },
};

// /parents/online-academy: the hero (full height, a violet shape until it has a photo), who it's for (four
// cards, 2×2), how learning works (light mint, three numbered steps), the eight learning areas (tiles
// that open a panel), the eight skills (light mint, flip cards), a route to a qualification (navy, with a
// three-stage timeline), FAQs and the closing enquiry band ("Interested in" set to the Online Academy).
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
        image={hero.image}
      />

      {/* Who it's for: four cards, 2×2 from 768px. No top padding from 1024px, where the taller hero
          already ends in space. */}
      <section className="bg-paper pt-lead pb-section lg:pt-0">
        <Container>
          <ParentSectionHeading headingStart={whoFor.headingStart} headingItalic={whoFor.headingItalic} lead={whoFor.lead} />
          <ul className="mt-content grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 md:gap-6">
            {whoFor.cards.map((card) => {
              const Icon = WHO_ICONS[card.icon] ?? Sparkles;
              return (
                <li
                  key={card.title}
                  className="flex gap-5 rounded-xl border border-ink/10 bg-white p-6 transition-colors duration-200 hover:border-accent md:p-8"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[21px] font-normal leading-[1.3] text-ink md:text-[22px]">{card.title}</h3>
                    <p className="mt-2 text-[16px] leading-[1.65] text-ink/70">{card.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* The hero's "How it works" button jumps here. */}
      {/* How learning works: three steps, side by side from 1024px with a thin rule above each, stacked
          below; the heading leads, the number is a small violet label. The hero's "How it works" button
          jumps here. */}
      <section id={howLearning.id} className="scroll-mt-20 bg-accent/[0.06] py-section">
        <Container>
          <ParentSectionHeading
            headingStart={howLearning.headingStart}
            headingItalic={howLearning.headingItalic}
            lead={howLearning.lead}
          />
          <ol className="mt-content grid list-none grid-cols-1 gap-10 p-0 lg:grid-cols-3 lg:gap-12">
            {howLearning.steps.map((step, i) => (
              <li key={step.title} className="border-t border-accent/30 pt-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.25em] text-accent-strong" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[26px] font-light leading-[1.2] text-ink md:text-[32px]">{step.title}</h3>
                <p className="mt-3 max-w-[420px] text-[17px] leading-[1.65] text-ink/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ParentLearningAreas tone="paper" variant="tiles" />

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
          {/* The three-stage timeline (DRAFT – confirm with the team): violet dots on a connecting line,
              across from 768px (the line runs from each dot to the next column's), down the left below. */}
          <ol className="mt-content grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-3 md:gap-8">
            {qualification.timeline.map((stage, i) => (
              <li
                key={stage.title}
                className={`relative pl-9 md:pt-10 md:pl-0 ${
                  i < qualification.timeline.length - 1
                    ? "after:absolute after:top-5 after:-bottom-8 after:left-[7px] after:w-px after:bg-accent-on-dark/40 md:after:top-[7px] md:after:-right-8 md:after:bottom-auto md:after:left-5 md:after:h-px md:after:w-auto"
                    : ""
                }`}
              >
                <span aria-hidden="true" className="absolute top-1 left-0 h-[15px] w-[15px] rounded-full bg-accent-on-dark ring-4 ring-accent-on-dark/20 md:top-0" />
                <p className="text-[12px] uppercase tracking-[0.2em] text-accent-on-dark">{stage.ages}</p>
                <h3 className="mt-2 text-[20px] font-normal leading-[1.3] text-white md:text-[22px]">{stage.title}</h3>
                <p className="mt-2 max-w-[360px] text-[16px] leading-[1.6] text-white/75">{stage.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[16px] leading-[1.6] text-white/80">{qualification.timelineNote}</p>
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
