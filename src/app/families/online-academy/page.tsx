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
import ParentTimeline from "@/components/parents/ParentTimeline";
import { parentsOnlineAcademyPage } from "@/content/families";

// Who it's for: the four cards' icons.
const WHO_ICONS: Record<string, LucideIcon> = { Globe, GraduationCap, House, Sparkles };

// Who it's for: every card lifts 5px with a soft violet shadow on hover (none with reduced motion).
const CARD_MOTION =
  "transition-[translate,box-shadow] duration-[350ms] ease-out hover:-translate-y-[5px] hover:shadow-[0_24px_48px_-24px_color-mix(in_srgb,var(--color-accent)_40%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const metadata: Metadata = {
  title: parentsOnlineAcademyPage.metaTitle,
  description: parentsOnlineAcademyPage.metaDescription,
  alternates: { canonical: "/families/online-academy" },
};

// /families/online-academy: the hero (full height, a violet shape until it has a photo), who it's for (a
// bento grid of four cards), how learning works (light violet tint, three steps with outlined numerals),
// the eight learning areas (tiles that open a panel), the eight skills (flip cards), a route to a
// qualification (plum, with the progression staircase), FAQs and the closing enquiry band ("Interested
// in" set to the Online Academy).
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

      {/* Who it's for: an asymmetric bento grid from 860px (1.25fr 1fr 1fr, two rows): "Families who want
          flexibility" a plum feature card down the first column (a soft violet glow top right, its text at
          the foot), the next two white cards, and "Families looking for a qualification" across the last
          two columns on the light violet tint, icon beside the text. One column below 860px. Each card
          lifts 5px with a soft violet shadow on hover. No top padding from 1024px, where the taller hero
          already ends in space. */}
      <section className="bg-paper pt-lead pb-section lg:pt-0">
        <Container>
          <ParentSectionHeading headingStart={whoFor.headingStart} headingItalic={whoFor.headingItalic} lead={whoFor.lead} />
          <ul className="mt-content grid list-none grid-cols-1 gap-[18px] p-0 min-[860px]:grid-cols-[1.25fr_1fr_1fr]">
            {whoFor.cards.map((card, i) => {
              const Icon = WHO_ICONS[card.icon] ?? Sparkles;
              const feature = i === 0;
              const wide = i === whoFor.cards.length - 1;
              return (
                <li
                  key={card.title}
                  className={`${CARD_MOTION} ${
                    feature
                      ? "relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl bg-ink bg-[radial-gradient(circle_at_100%_0%,color-mix(in_srgb,var(--color-accent-on-dark)_32%,transparent),transparent_55%)] p-8 md:p-10 min-[860px]:row-span-2"
                      : wide
                        ? "flex flex-col gap-5 rounded-3xl bg-accent/[0.06] p-8 min-[860px]:col-span-2 min-[860px]:flex-row min-[860px]:items-start min-[860px]:gap-6"
                        : "flex flex-col gap-5 rounded-3xl border border-ink/10 bg-white p-8"
                  }`}
                >
                  <span
                    className={`flex shrink-0 items-center justify-center rounded-full ${
                      feature
                        ? "absolute top-8 left-8 h-[58px] w-[58px] bg-white/12 md:top-10 md:left-10"
                        : `h-[52px] w-[52px] ${wide ? "bg-white" : "bg-accent/10"}`
                    }`}
                  >
                    <Icon className={`h-6 w-6 ${feature ? "text-action" : "text-accent"}`} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className={feature ? "mt-[90px]" : ""}>
                    <h3
                      className={
                        feature
                          ? "text-[28px] font-light leading-[1.2] text-white"
                          : "text-[21px] font-normal leading-[1.3] text-ink"
                      }
                    >
                      {card.title}
                    </h3>
                    <p
                      className={
                        feature
                          ? "mt-3 text-[16.5px] leading-[1.6] text-accent-on-dark"
                          : "mt-2 text-[15.5px] leading-[1.6] text-ink/70"
                      }
                    >
                      {card.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* How learning works: three steps in equal columns from 860px, one column below. Each has its
          number as a large outlined numeral (light violet stroke, filled violet on hover or focus within),
          a thin rail with a violet dot at its start (a violet line draws along it on hover or focus within),
          then the heading and text. The hero's "How it works" button jumps here. */}
      <section id={howLearning.id} className="scroll-mt-20 bg-accent/[0.06] py-section">
        <Container>
          <ParentSectionHeading
            headingStart={howLearning.headingStart}
            headingItalic={howLearning.headingItalic}
            lead={howLearning.lead}
          />
          <ol className="mt-content grid list-none grid-cols-1 gap-11 p-0 min-[860px]:grid-cols-3 min-[860px]:gap-0">
            {howLearning.steps.map((step, i) => (
              <li key={step.title} className="group min-[860px]:pr-9">
                <p
                  className="text-[88px] font-light leading-none text-transparent transition-[color,-webkit-text-stroke-color] duration-[400ms] ease-out [-webkit-text-stroke:1px_var(--color-accent-on-dark)] group-focus-within:text-accent group-focus-within:[-webkit-text-stroke-color:var(--color-accent)] group-hover:text-accent group-hover:[-webkit-text-stroke-color:var(--color-accent)] motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div aria-hidden="true" className="relative mt-[22px] h-px bg-ink/10">
                  <span className="absolute -top-1 left-0 h-[9px] w-[9px] rounded-full bg-accent" />
                  <span className="absolute inset-y-0 left-0 w-0 bg-accent transition-[width] duration-[600ms] ease-out group-focus-within:w-full group-hover:w-full motion-reduce:transition-none" />
                </div>
                <h3 className="mt-7 text-[24px] font-normal leading-[1.25] text-ink">{step.title}</h3>
                <p className="mt-3 max-w-[420px] text-[16px] leading-[1.65] text-ink/70">{step.text}</p>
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
