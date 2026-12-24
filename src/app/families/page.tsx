import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import Faq from "@/components/sections/Faq";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentFamilyCards from "@/components/parents/ParentFamilyCards";
import ParentPathwayCards from "@/components/parents/ParentPathwayCards";
import ParentSchoolsBand from "@/components/parents/ParentSchoolsBand";
import OxfordAqaLogo from "@/components/shared/OxfordAqaLogo";
import ParentLearningAreas from "@/components/parents/ParentLearningAreas";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { SHOW_FAMILIES_SCHOOL_LOGOS, parentsHome } from "@/content/families";
import { aboutMission } from "@/content/about";

// The mission's final phrase ("to change the world"), italic here; the full stop stays upright.
const missionEnd = aboutMission.headingEnd.replace(/\.$/, "");

export const metadata: Metadata = {
  title: parentsHome.metaTitle,
  description: parentsHome.metaDescription,
  alternates: { canonical: "/families" },
};

// /families, top to bottom (rebuilt December 2026): 01 the hero (its one photo; "Explore learning
// options" jumps to 04), 02 a different approach to learning (our mission and a short paragraph),
// 03 learning that works for your family (light tint, four cards in an asymmetric grid), 04 the two learning options (two
// pathway cards, the International GCSE first), 05 the eight learning areas (light tint, the logo's
// dots), 06 why families choose 8billionideas (plum: two figures that count up, then OxfordAQA), 07 FAQs
// (soft rows) and 08 the closing call to action (its button opens the enquiry pop-up with "Not sure yet"
// chosen). The eight skills' flip cards are on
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

      {/* 03 Learning that works for your family (light tint): the heading, then four cards in an asymmetric
          grid from 1024px (ParentFamilyCards: wide + narrow, then narrow + wide), two equal columns from
          768px and one below. Each card has an image area (or a placeholder) and is one link (or, for
          International families, opens the enquiry pop-up with "Not sure yet"). */}
      <section className="bg-accent/[0.06] py-section-tight">
        <Container>
          <ParentSectionHeading
            eyebrow={forFamilies.eyebrow}
            headingStart={forFamilies.headingStart}
            headingItalic={forFamilies.headingItalic}
          />
          <div className="mt-10 md:mt-12 lg:mt-14">
            <ParentFamilyCards cards={forFamilies.cards} />
          </div>
        </Container>
      </section>

      {/* 04 Find the right path for your child: two "pathway" cards of equal weight (ParentPathwayCards),
          the International GCSE first, side by side from 1024px and stacked below. */}
      <section id={options.id} className="scroll-mt-20 bg-paper py-section-tight">
        <Container>
          <ParentSectionHeading
            eyebrow={options.eyebrow}
            headingStart={options.headingStart}
            headingItalic={options.headingItalic}
            lead={options.text}
          />
          <div className="mt-content">
            <ParentPathwayCards />
          </div>
        </Container>
      </section>

      {/* 05 Eight areas. A lifetime of possibilities. (light tint, the logo's dots) */}
      <ParentLearningAreas tone="mint" variant="dots" heading={learningAreas} link={learningAreas.link} />

      {/* 06 Why families choose 8billionideas (plum): the two approved figures as big, static numerals (the
          count-up was removed, Cam, December 2026), each with its line underneath, then
          OxfordAQA set apart after a thin vertical divider – the white OxfordAQA logo, the statement and its
          line. Three columns from 1024px; below that the figures sit side by side (stacked below 640px)
          and OxfordAQA goes under them after a thin horizontal divider. 48px at the foot when the
          partner-schools band's white panel rises into it, the usual spacing when the band is hidden. */}
      <section className={`bg-ink pt-section-tight ${SHOW_FAMILIES_SCHOOL_LOGOS ? "pb-12" : "pb-section-tight"}`}>
        <Container>
          <ParentSectionHeading
            eyebrow={whyUs.eyebrow}
            headingStart={whyUs.headingStart}
            headingItalic={whyUs.headingItalic}
            tone="dark"
          />
          <div className="mt-content grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[auto_auto_minmax(0,1fr)] lg:gap-0">
            {whyUs.stats.map((stat) => (
              <p key={stat.figure} className="flex flex-col lg:pr-10 xl:pr-16">
                <span className="text-[64px] font-light leading-none tracking-[-0.03em] text-white md:text-[72px] xl:text-[88px]">
                  {stat.figure}
                </span>
                <span className="mt-4 max-w-[300px] text-balance text-[17px] leading-[1.5] text-white/80">{stat.text}</span>
              </p>
            ))}
            <div className="border-t border-white/20 pt-8 sm:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-10 xl:pl-16">
              <OxfordAqaLogo width={150} variant="dark" />
              <p className="mt-6 max-w-[360px] text-balance text-[20px] font-light leading-[1.35] text-white md:text-[22px]">
                {whyUs.partner.title}
              </p>
              <p className="mt-2 text-[16px] leading-[1.5] text-white/80">{whyUs.partner.text}</p>
            </div>
          </div>
          {/* Testimonial slot, for later: no approved family testimonial yet (CLAUDE.md – no unconfirmed
              testimonials). Add one here, under the facts, once it's signed off. */}
          {/* <figure className="mt-content max-w-[760px] border-l-2 border-accent-on-dark pl-6">
            <blockquote className="text-[20px] font-light leading-[1.5] text-white md:text-[24px]">…</blockquote>
            <figcaption className="mt-4 text-[15px] text-white/75">…</figcaption>
          </figure> */}
        </Container>
      </section>
      {/* The partner-schools band: a white panel with a diagonal top edge that drops down to show every
          logo (ParentSchoolsBand). Hidden while SHOW_FAMILIES_SCHOOL_LOGOS is false. */}
      {SHOW_FAMILIES_SCHOOL_LOGOS && <ParentSchoolsBand />}

      {/* 07 FAQs */}
      <Faq headline={faq.heading} faqs={faq.items} tone="surface" spacing="tight" rows="soft" />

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
