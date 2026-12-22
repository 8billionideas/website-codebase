import type { Metadata } from "next";
import Link from "next/link";
import MissionBand from "@/components/about/MissionBand";
import Container from "@/components/layout/Container";
import ParentCards from "@/components/parents/ParentCards";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import ParentImageSlot from "@/components/parents/ParentImageSlot";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentSteps from "@/components/parents/ParentSteps";
import { aboutImages, parentsAboutPage, SHOW_FAMILIES_TEAM } from "@/content/families";

// Not indexed while the page has interim wording (the TO CONFIRM comments in parentsAboutPage). Once it's
// settled: remove robots, and add the page to src/app/sitemap.ts.
export const metadata: Metadata = {
  title: parentsAboutPage.metaTitle,
  description: parentsAboutPage.metaDescription,
  alternates: { canonical: "/families/about" },
  robots: { index: false, follow: false },
};

// /families/about, written for parents (rebuilt December 2026; it used to show /about's content), top to
// bottom: 01 the hero, 02 our story (light tint, with the two approved figures), 03 our mission (the same
// band as /about), 04 what we believe (three cards), 05 what we do (light tint, three cards), 06 the people
// behind it (hidden while SHOW_FAMILIES_TEAM is false), 07 what happens when you get in touch (three steps)
// and 08 the closing band, as on the product pages. Its image slots (aboutImages in src/content/families.ts)
// show labelled placeholders until photos are confirmed.
export default function ParentsAboutPage() {
  const { hero, story, beliefs, whatWeDo, team, steps } = parentsAboutPage;
  return (
    <>
      {/* 01 Hero */}
      <ParentPageHero
        eyebrow={hero.eyebrow}
        headingStart={hero.headingStart}
        headingItalic={hero.headingItalic}
        lead={hero.lead}
        secondary={hero.secondaryCta}
        aside={<ParentImageSlot image={aboutImages.hero} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 560px, 90vw" preload />}
      />

      {/* 02 Our story: the heading and image beside the story from 1024px, the figures under a thin rule,
          lined up with the story. One column below 1024px. */}
      <section className="bg-accent/[0.06] py-section">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-[5fr_6fr] lg:gap-14 xl:gap-20">
          <div>
            <ParentSectionHeading eyebrow={story.eyebrow} headingStart={story.headingStart} headingItalic={story.headingItalic} />
            <div className="mt-8">
              <ParentImageSlot image={aboutImages.story} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 470px, 90vw" />
            </div>
          </div>
          <div>
            <div className="max-w-[680px] space-y-5 text-[17px] leading-[1.7] text-ink/75 md:text-[18px]">
              {story.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-content grid max-w-[680px] grid-cols-1 gap-8 border-t border-ink/12 pt-8 sm:grid-cols-2">
              {story.stats.map((stat) => (
                <p key={stat.figure} className="flex flex-col">
                  <span className="whitespace-nowrap text-[48px] font-light leading-none tracking-[-0.02em] text-accent md:text-[56px] lg:text-[44px] xl:text-[56px]">
                    {stat.figure}
                  </span>
                  <span className="mt-3 text-[16px] leading-[1.5] text-ink/75">{stat.text}</span>
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 03 Our mission */}
      <MissionBand />

      {/* 04 What we believe: a wide image band, then the cards */}
      <section className="bg-paper py-section">
        <Container>
          <ParentSectionHeading eyebrow={beliefs.eyebrow} headingStart={beliefs.headingStart} headingItalic={beliefs.headingItalic} />
          <div className="mt-content">
            <ParentImageSlot image={aboutImages.beliefs} ratio="aspect-[16/7]" sizes="(min-width: 1200px) 1104px, 92vw" />
          </div>
          <div className="mt-4 lg:mt-5">
            <ParentCards cards={beliefs.cards} columns={3} />
          </div>
        </Container>
      </section>

      {/* 05 What we do: three cards, an image at the top of each (beside the text from 768px to 1023px,
          where three columns are too narrow). The hero's "See what we do" jumps here. */}
      <section id={whatWeDo.id} className="scroll-mt-20 bg-accent/[0.06] py-section">
        <Container>
          <ParentSectionHeading eyebrow={whatWeDo.eyebrow} headingStart={whatWeDo.headingStart} headingItalic={whatWeDo.headingItalic} />
          <ul className="mt-content grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-3 lg:gap-5">
            {whatWeDo.blocks.map((block) => (
              <li
                key={block.title}
                className="flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white md:max-lg:flex-row md:max-lg:items-start md:max-lg:p-6"
              >
                <ParentImageSlot
                  image={block.image}
                  ratio="aspect-[3/2]"
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 280px, 90vw"
                  className="shrink-0 md:max-lg:w-[280px] md:max-lg:rounded-xl"
                />
                <div className="flex flex-1 flex-col p-5 md:p-6 md:max-lg:py-0 md:max-lg:pr-0">
                  <h3 className="text-balance text-[22px] font-light leading-[1.25] tracking-[-0.01em] text-ink md:text-[24px]">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-ink/70">{block.text}</p>
                  {block.note && <p className="mt-3 text-[16px] leading-[1.6] text-ink/70">{block.note}</p>}
                  {block.link && (
                    <Link
                      href={block.link.href}
                      className="mt-auto inline-block self-start pt-5 text-[16px] font-medium text-accent underline decoration-transparent underline-offset-2 transition-colors hover:decoration-accent focus-visible:decoration-accent"
                    >
                      {block.link.label}
                      <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 06 The people behind it: a photo slot and a short note. Hidden until both are approved. */}
      {SHOW_FAMILIES_TEAM && (
        <section className="bg-paper pt-section">
          <Container className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
            <ParentImageSlot
              image={aboutImages.team}
              ratio="aspect-[4/5]"
              sizes="(min-width: 768px) 440px, 90vw"
              className="max-w-[440px] rounded-xl"
            />
            <div>
              <ParentSectionHeading eyebrow={team.eyebrow} headingStart={team.headingStart} headingItalic={team.headingItalic} />
              {team.note && <p className="mt-lead max-w-[640px] text-[18px] leading-[1.65] text-ink/75">{team.note}</p>}
            </div>
          </Container>
        </section>
      )}

      {/* 07 What happens when you get in touch */}
      <section className="bg-paper py-section">
        <Container>
          <ParentSectionHeading
            eyebrow={steps.eyebrow}
            headingStart={steps.headingStart}
            headingItalic={steps.headingItalic}
            lead={steps.lead}
          />
          <ParentSteps steps={steps.items} />
        </Container>
      </section>

      {/* 08 The closing band, as on the product pages */}
      <ParentEnquiryBand />
    </>
  );
}
