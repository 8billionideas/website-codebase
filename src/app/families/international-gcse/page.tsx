import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Award, Check, FileText, House, Lightbulb, MessageCircle, Users, type LucideIcon } from "lucide-react";
import Container from "@/components/layout/Container";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentThemeTabs from "@/components/parents/ParentThemeTabs";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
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

const WHY_ICONS: Record<string, LucideIcon> = { Award, House, Lightbulb, MessageCircle };
// "Your child's school doesn't need to offer it": the three points' icons.
const POINT_ICONS: Record<string, LucideIcon> = { Award, House, Users };

// /families/international-gcse, top to bottom (Cam, December 2026): the hero, "Your child's school
// doesn't need to offer it", why it matters (light mint, with an image), how the qualification works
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

      {/* Studying from home, given room: the standard section spacing, a heading a step up, and from
          1024px the heading and key message on the left with three points stacked on the right (all
          stacked below). */}
      <section className="bg-paper py-section">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-20">
          <div>
            <p className="mb-eyebrow text-[12px] uppercase tracking-[0.25em] text-accent">{fromHome.eyebrow}</p>
            <h2 className="max-w-[760px] text-balance text-[36px] font-light leading-[1.12] tracking-[-0.01em] text-ink md:text-[56px]">
              {fromHome.headingStart} <em className="text-accent">{fromHome.headingItalic}</em>
            </h2>
            <p className="mt-lead max-w-[680px] text-[19px] leading-[1.6] text-ink/75 md:text-[21px]">{fromHome.text}</p>
          </div>
          <ul className="list-none space-y-8 p-0">
            {fromHome.points.map((point) => {
              const Icon = POINT_ICONS[point.icon] ?? Award;
              return (
                <li key={point.title} className="flex gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[20px] font-normal leading-[1.3] text-ink">{point.title}</h3>
                    <p className="mt-1.5 text-[16px] leading-[1.6] text-ink/70">{point.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Why it matters: the image beside the four points from 1024px (the image on top below). */}
      <section className="bg-accent/[0.06] py-section-tight">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* The photo fades to white on its left and bottom, so it's cropped in on the people (top right). */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl lg:aspect-[4/5]">
            {/* Zoomed in 1.45×, so "sizes" asks for a larger file than the frame. */}
            <Image
              src={why.image.src}
              alt={why.image.alt}
              fill
              sizes="(min-width: 1280px) 820px, (min-width: 1024px) 66vw, 145vw"
              className="origin-[80%_15%] scale-[1.45] object-cover object-[80%_20%] mix-blend-multiply"
            />
          </div>
          <div>
            <ParentSectionHeading headingStart={why.headingStart} headingItalic={why.headingItalic} />
            <ul className="mt-8 list-none divide-y divide-ink/10 border-y border-ink/10 p-0">
              {why.cards.map((card) => {
                const Icon = WHY_ICONS[card.icon] ?? Lightbulb;
                return (
                  <li key={card.title} className="flex gap-5 py-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Icon className="h-6 w-6 text-accent-strong" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[21px] font-normal leading-[1.3] text-ink md:text-[23px]">{card.title}</h3>
                      <p className="mt-1 text-[16px] leading-[1.55] text-ink/70 md:text-[17px]">{card.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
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
