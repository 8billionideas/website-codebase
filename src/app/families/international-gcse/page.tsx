import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Award, Check, FileText, House, Users, type LucideIcon } from "lucide-react";
import Container from "@/components/layout/Container";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentThemeTabs from "@/components/parents/ParentThemeTabs";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import ParentReveal from "@/components/parents/ParentReveal";
import ParentWhyAccordion from "@/components/parents/ParentWhyAccordion";
import { gcse } from "@/content/gcse";
import { PILLARS, type PillarName } from "@/content/curriculumMapping";
import { parentsGcsePage } from "@/content/families";

export const metadata: Metadata = {
  title: parentsGcsePage.metaTitle,
  description: parentsGcsePage.metaDescription,
  alternates: { canonical: "/families/international-gcse" },
};

// /qualifications' project themes and example research questions (it has no theme descriptions), in
// its order.
const themes = [...gcse.projectThemes.pillars].sort(
  (x, y) => PILLARS.indexOf(x.name as PillarName) - PILLARS.indexOf(y.name as PillarName)
);

// "Your child's school doesn't need to offer it": the three points' icons.
const POINT_ICONS: Record<string, LucideIcon> = { Award, House, Users };

// /families/international-gcse, top to bottom (Cam, December 2026): the hero, "Your child's school
// doesn't need to offer it" (three step cards), why it matters (light tint, the photo beside an accordion), how the qualification works
// (navy), the project themes (tabs), how it's assessed (light mint), FAQs and the closing enquiry band
// ("Interested in" set to the International GCSE).
export default function ParentsInternationalGcsePage() {
  const { hero, why, qualification, topics, assessed, fromHome, faq } = parentsGcsePage;
  // The assessment bar's two parts, as wide as their weightings (the descriptions below line up with
  // them from 768px).
  const columns = { "--parts": assessed.parts.map((part) => `${part.weighting}fr`).join(" ") } as CSSProperties;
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

      {/* "Your child's school doesn't need to offer it" (Cam, December 2026, from the section mock-up): the
          heading on the left and the key message on the right from 1024px, then three numbered step cards
          in a row from 1024px (stacked below), each with a round icon badge over its top edge, joined by a
          dashed violet line behind them (only when they're in a row); hovering a card lifts it, softens its border
          to violet and fills the badge. A small pill underneath. Each block fades up as it scrolls in. */}
      <section className="bg-paper py-section">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-end lg:gap-[72px] xl:grid-cols-[1.2fr_1fr]">
            <ParentReveal>
              <p className="mb-eyebrow text-[12px] uppercase tracking-[0.25em] text-accent">{fromHome.eyebrow}</p>
              <h2 className="text-balance text-[34px] font-light leading-[1.12] tracking-[-0.01em] text-ink md:text-[48px] xl:text-[52px]">
                {fromHome.headingStart} <em className="text-accent xl:block xl:whitespace-nowrap">{fromHome.headingItalic}</em>
              </h2>
            </ParentReveal>
            <ParentReveal as="p" className="max-w-[520px] text-[17px] leading-[1.7] text-ink/75 md:text-[18px]">
              {fromHome.text}
            </ParentReveal>
          </div>
          <ol className="relative mt-[88px] grid list-none grid-cols-1 gap-[70px] p-0 lg:mt-[100px] lg:grid-cols-3 lg:gap-6">
            {/* The connector, level with the badges' centres; the cards cover it, so it shows between them. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[8%] top-[7px] hidden h-px bg-[repeating-linear-gradient(90deg,var(--color-accent)_0_6px,transparent_6px_12px)] opacity-45 lg:block"
            />
            {fromHome.points.map((point, index) => {
              const Icon = POINT_ICONS[point.icon] ?? Award;
              return (
                <ParentReveal key={point.title} as="li" delay={index * 100} className="relative flex">
                  <div className="group/step relative flex w-full flex-col rounded-2xl border border-accent/15 bg-white px-6 pb-8 pt-[34px] transition-[translate,box-shadow,border-color] duration-[350ms] ease-out hover:-translate-y-1.5 hover:border-accent/35 hover:shadow-[0_24px_48px_-24px_color-mix(in_srgb,var(--color-accent)_35%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:px-[30px]">
                    <span aria-hidden="true" className="absolute right-6 top-[26px] text-[13px] tracking-[0.1em] text-accent/60 lg:right-7">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="-mt-[62px] mb-[22px] flex h-[70px] w-[70px] items-center justify-center rounded-full border-[6px] border-paper bg-[color-mix(in_srgb,var(--color-accent)_10%,var(--color-paper))] text-accent transition-colors duration-[350ms] group-hover/step:bg-accent group-hover/step:text-white motion-reduce:transition-none"
                    >
                      <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
                    </span>
                    <h3 className="mb-2.5 text-[20px] font-normal leading-[1.3] text-ink">{point.title}</h3>
                    <p className="text-[15px] leading-[1.65] text-ink/70">{point.text}</p>
                  </div>
                </ParentReveal>
              );
            })}
          </ol>
          <ParentReveal className="mt-9">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-[13px] leading-[1.4] text-ink">
              <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 rounded-full bg-accent" />
              {fromHome.badge}
            </p>
          </ParentReveal>
        </Container>
      </section>

      {/* Why it matters (Cam, December 2026, from the section mock-up): the photo in a rounded frame with a
          soft dark fade at its foot and a frosted label over it, beside the heading and a four-point
          accordion from 1024px (stacked below). IMAGE SOURCE/LICENCE TO BE CONFIRMED BEFORE LAUNCH. */}
      <section className="bg-accent/[0.06] py-section-tight">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <ParentReveal className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[28px] shadow-[0_40px_70px_-40px_color-mix(in_srgb,var(--color-dark)_50%,transparent)] lg:aspect-[4/4.6]">
            <Image
              src={why.image.src}
              alt={why.image.alt}
              fill
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[60%_30%]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,color-mix(in_srgb,var(--color-dark)_55%,transparent))]"
            />
            <div className="absolute inset-x-4 bottom-4 z-[1] flex items-center gap-3.5 rounded-2xl bg-white/90 px-5 py-4 text-[14px] leading-[1.4] text-ink backdrop-blur-md md:inset-x-[22px] md:bottom-[22px]">
              <span aria-hidden="true" className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-accent text-white">
                <Award className="h-[22px] w-[22px]" strokeWidth={1.5} />
              </span>
              <p>
                <strong className="block font-medium text-dark">{why.label.title}</strong>
                {why.label.text}
              </p>
            </div>
          </ParentReveal>
          <ParentReveal>
            <ParentSectionHeading headingStart={why.headingStart} headingItalic={why.headingItalic} />
            <div className="mt-8 md:mt-[34px]">
              <ParentWhyAccordion items={why.cards} />
            </div>
          </ParentReveal>
        </Container>
      </section>

      {/* The hero's "How it works" button jumps here. */}
      <section id={qualification.id} className="scroll-mt-20 bg-ink py-section-tight">
        <Container>
          <ParentSectionHeading headingStart={qualification.headingStart} headingItalic={qualification.headingItalic} tone="dark" />
          <div className="mt-content grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {qualification.projects.map((project) => (
              <div key={project.label} className="rounded-xl border border-white/15 bg-white/[0.04] p-6 md:p-7">
                <p className="text-[12px] uppercase tracking-[0.25em] text-accent-on-dark">{project.label}</p>
                <h3 className="mt-2 text-[26px] font-light leading-[1.2] text-white md:text-[30px]">{project.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-white/80">{project.text}</p>
                <ul className="mt-5 list-none space-y-2.5 border-t border-white/10 p-0 pt-5">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] leading-[1.5] text-white/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-on-dark" strokeWidth={2} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-section-tight">
        <Container>
          <ParentSectionHeading
            eyebrow={topics.eyebrow}
            headingStart={topics.headingStart}
            headingItalic={topics.headingItalic}
            lead={topics.lead}
          />
          <div className="mt-content">
            <ParentThemeTabs
              themes={themes.map(({ name, question }) => ({ name, question }))}
              label={topics.themesLabel}
              questionLabel={topics.questionLabel}
            />
          </div>
        </Container>
      </section>

      <section className="bg-accent/[0.06] py-section-tight">
        <Container>
          <ParentSectionHeading headingStart={assessed.headingStart} headingItalic={assessed.headingItalic} lead={assessed.text} />
          <div style={columns} className="mt-content">
            {/* One bar split by weighting. */}
            <div
              role="img"
              aria-label={assessed.parts.map((part) => `${part.title} ${part.weighting}%`).join(", ")}
              className="grid h-12 grid-cols-[var(--parts)] overflow-hidden rounded-full text-[15px] font-medium"
            >
              {assessed.parts.map((part, i) => (
                <div
                  key={part.title}
                  className={`flex items-center px-5 ${i === 0 ? "bg-accent text-on-accent" : "bg-ink text-white"}`}
                >
                  {part.weighting}%
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[var(--parts)] md:gap-8">
              {assessed.parts.map((part, i) => (
                <div key={part.title}>
                  <h3 className="flex items-center gap-2.5 text-[18px] font-normal leading-[1.35] text-ink">
                    <span className={`h-3 w-3 shrink-0 rounded-full ${i === 0 ? "bg-accent" : "bg-ink"}`} aria-hidden="true" />
                    {part.title} · {part.weighting}%
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink/70">{part.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex gap-4 border-t border-ink/10 pt-6">
              <FileText className="mt-0.5 h-6 w-6 shrink-0 text-ink" strokeWidth={1.5} aria-hidden="true" />
              <p className="max-w-[760px] text-[15px] leading-[1.6] text-ink/70">
                <span className="font-medium text-ink">{assessed.noExam.title}.</span> {assessed.noExam.text}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs (shown again December 2026). */}
      <Faq headline={faq.heading} faqs={faq.items} tone="surface" spacing="tight" />

      <ParentEnquiryBand />
    </>
  );
}
