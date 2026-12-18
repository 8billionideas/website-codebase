import type { Metadata } from "next";
import { Check, GraduationCap, Monitor } from "lucide-react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentCards from "@/components/parents/ParentCards";
import ParentLearningAreas from "@/components/parents/ParentLearningAreas";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsHome } from "@/content/families";
import { aboutMission } from "@/content/about";

// The mission's final phrase ("to change the world"), italic here; the full stop stays upright.
const missionEnd = aboutMission.headingEnd.replace(/\.$/, "");

// The two learning options' icons, in order (the International GCSE, then the Online Academy).
const PRODUCT_ICONS = [GraduationCap, Monitor];

export const metadata: Metadata = {
  title: parentsHome.metaTitle,
  description: parentsHome.metaDescription,
  alternates: { canonical: "/families" },
};

// /families, top to bottom (rebuilt December 2026): 01 the hero (its one photo; "Explore learning
// options" jumps to 04), 02 a different approach to learning (our mission and a short paragraph),
// 03 learning that works for your family (light tint, four cards), 04 the two learning options (two large
// cards, the International GCSE first), 05 the eight learning areas (light tint, the logo's dots),
// 06 why families choose 8billionideas (plum, three facts), 07 FAQs and 08 the closing call to action
// (its button opens the enquiry pop-up with "Not sure yet" chosen). The eight skills' flip cards are on
// /families/online-academy only.
export default function ParentsPage() {
  const { hero, approach, forFamilies, options, learningAreas, whyUs, faq, closing } = parentsHome;
  return (
    <>
      {/* 01 Hero */}
      <ParentPageHero
        eyebrow={hero.eyebrow}
        headingStart={hero.headingStart}
        headingItalic={hero.headingItalic}
        headingEnd={hero.headingEnd}
        lead={hero.lead}
        primary={hero.primaryCta}
        secondary={hero.secondaryCta}
        tags={hero.tags}
        image={hero.image}
      />

      {/* 02 A different approach to learning: our mission, word for word from /about (aboutMission), and a
          short paragraph under it. A slim section on paper with less padding than the sections around it
          (py-content), no box or dividers – the eyebrow in a quarter-width column, the line in the other
          three quarters at card-heading size, left-aligned with a thin violet rule beside it and its final
          phrase in italic violet, the paragraph lined up with the line's text. Stacked below 768px. */}
      <section className="bg-paper py-content" aria-labelledby="our-mission">
        <Container>
          <div className="grid grid-cols-1 gap-eyebrow md:grid-cols-4 md:gap-8">
            <p className="text-[12px] uppercase tracking-[0.25em] text-accent md:pt-1">{aboutMission.eyebrow}</p>
            <div className="md:col-span-3">
              <h2
                id="our-mission"
                className="max-w-[720px] border-l-2 border-accent pl-5 text-balance text-[22px] font-light leading-[1.35] tracking-[-0.01em] text-ink md:pl-6 md:text-[28px]"
              >
                {aboutMission.headingStart} {aboutMission.headingItalic}{" "}
                <em className="text-accent">{missionEnd}</em>.
              </h2>
              <p className="mt-5 max-w-[720px] pl-[22px] text-[17px] leading-[1.65] text-ink/75 md:pl-[26px] md:text-[18px]">
                {approach}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 Learning that works for your family: the heading beside a 2×2 grid of compact cards from 1024px,
          stacked below (the cards two across from 768px, one below). */}
      <section className="bg-accent/[0.06] py-section-tight">
        <Container className="grid grid-cols-1 gap-content lg:grid-cols-[2fr_3fr] lg:gap-16">
          <ParentSectionHeading
            eyebrow={forFamilies.eyebrow}
            headingStart={forFamilies.headingStart}
            headingItalic={forFamilies.headingItalic}
          />
          <ParentCards cards={forFamilies.cards} columns={2} />
        </Container>
      </section>

      {/* 04 Find the right path for your child: two large cards of equal height, side by side from 1024px
          (the International GCSE first), stacked below. The card style (white, a light border, an accent
          outline on hover), a step up in size and padding. */}
      <section id={options.id} className="scroll-mt-20 bg-paper py-section-tight">
        <Container>
          <ParentSectionHeading
            eyebrow={options.eyebrow}
            headingStart={options.headingStart}
            headingItalic={options.headingItalic}
            lead={options.text}
          />
          <ul className="mt-content grid list-none grid-cols-1 gap-5 p-0 lg:grid-cols-2 lg:gap-6">
            {options.products.map((product, i) => {
              const Icon = PRODUCT_ICONS[i] ?? GraduationCap;
              return (
                <li
                  key={product.title}
                  className="flex flex-col rounded-xl border border-ink/10 bg-white p-5 transition-colors duration-200 hover:border-accent sm:p-8 xl:p-10"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[28px] font-light leading-[1.2] tracking-[-0.01em] text-ink md:text-[34px]">
                    {product.title}
                  </h3>
                  <p className="mt-3 text-[17px] leading-[1.6] text-ink/75">{product.text}</p>
                  <ul className="mt-6 list-none divide-y divide-ink/10 border-y border-ink/10 p-0">
                    {product.points.map((point) => (
                      <li key={point} className="flex items-center gap-3 py-3 text-[16px] leading-[1.4] text-ink">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10">
                          <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden="true" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    {/* No arrow below 640px, so "Explore the International GCSE" fits on one line in the card. */}
                    <Button href={product.cta.href} arrow className="w-full sm:w-auto max-sm:[&>svg]:hidden">
                      {product.cta.label}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 05 Eight areas. A lifetime of possibilities. (light tint, the logo's dots) */}
      <ParentLearningAreas tone="mint" variant="dots" heading={learningAreas} link={learningAreas.link} />

      {/* 06 Why families choose 8billionideas (plum): three facts, approved figures only, in a row from
          768px and stacked below. */}
      <section className="bg-ink py-section-tight">
        <Container>
          <ParentSectionHeading
            eyebrow={whyUs.eyebrow}
            headingStart={whyUs.headingStart}
            headingItalic={whyUs.headingItalic}
            tone="dark"
          />
          <ul className="mt-content grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-3 md:gap-10">
            {whyUs.facts.map((fact) => (
              <li key={fact.title} className="border-t-2 border-accent-on-dark pt-5">
                <p className="text-balance text-[24px] font-light leading-[1.25] tracking-[-0.01em] text-white md:text-[28px]">
                  {fact.title}
                </p>
                <p className="mt-2 text-[16px] leading-[1.5] text-white/75">{fact.text}</p>
              </li>
            ))}
          </ul>
          {/* Testimonial slot, for later: no approved family testimonial yet (CLAUDE.md – no unconfirmed
              testimonials). Add one here, under the facts, once it's signed off. */}
          {/* <figure className="mt-content max-w-[760px] border-l-2 border-accent-on-dark pl-6">
            <blockquote className="text-[20px] font-light leading-[1.5] text-white md:text-[24px]">…</blockquote>
            <figcaption className="mt-4 text-[15px] text-white/75">…</figcaption>
          </figure> */}
        </Container>
      </section>

      {/* 07 FAQs */}
      <Faq headline={faq.heading} faqs={faq.items} tone="surface" spacing="tight" />

      {/* 08 The closing call to action: "Not sure yet" chosen in the enquiry form. */}
      <ParentEnquiryBand
        headingStart={closing.headingStart}
        headingItalic={closing.headingItalic}
        text={closing.text}
        cta={closing.cta}
        interest={closing.interest}
      />
    </>
  );
}
