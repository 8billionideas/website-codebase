import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import MissionBand from "@/components/about/MissionBand";
import Container from "@/components/layout/Container";
import ParentCards from "@/components/parents/ParentCards";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentSteps from "@/components/parents/ParentSteps";
import ParentToConfirm from "@/components/parents/ParentToConfirm";
import { parentsAboutPage, SHOW_FAMILIES_TEAM } from "@/content/families";

// Not indexed while the page has "[TO CONFIRM: …]" copy on it. Once it's all confirmed: remove robots, and
// add the page to src/app/sitemap.ts.
export const metadata: Metadata = {
  title: parentsAboutPage.metaTitle,
  description: parentsAboutPage.metaDescription,
  alternates: { canonical: "/families/about" },
  robots: { index: false, follow: false },
};

// /families/about, written for parents (rebuilt December 2026; it used to show /about's content), top to
// bottom: 01 the hero, 02 our story (light tint, with the two approved figures), 03 our mission (the same
// band as /about), 04 what we believe (three cards), 05 what we do (light tint, three rows), 06 the people
// behind it (hidden while SHOW_FAMILIES_TEAM is false), 07 what happens when you get in touch (three steps)
// and 08 the closing band, as on the product pages.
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
      />

      {/* 02 Our story: the heading beside the story from 1024px (2fr 3fr), then the figures under a thin
          rule, lined up with the story. One column below 1024px. */}
      <section className="bg-accent/[0.06] py-section">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_3fr] lg:gap-14 xl:gap-20">
          <ParentSectionHeading eyebrow={story.eyebrow} headingStart={story.headingStart} headingItalic={story.headingItalic} />
          <div>
            <div className="max-w-[680px] space-y-5 text-[17px] leading-[1.7] text-ink/75 md:text-[18px]">
              {story.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-content grid max-w-[680px] grid-cols-1 gap-8 border-t border-ink/12 pt-8 sm:grid-cols-2">
              {story.stats.map((stat) => (
                <p key={stat.figure} className="flex flex-col">
                  <span className="whitespace-nowrap text-[48px] font-light leading-none tracking-[-0.02em] text-accent md:text-[56px]">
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

      {/* 04 What we believe */}
      <section className="bg-paper py-section">
        <Container>
          <ParentSectionHeading eyebrow={beliefs.eyebrow} headingStart={beliefs.headingStart} headingItalic={beliefs.headingItalic} />
          <div className="mt-content">
            <ParentCards cards={beliefs.cards} columns={3} />
          </div>
        </Container>
      </section>

      {/* 05 What we do: a row each, its name on the left and its line and link on the right from 768px. The
          hero's "See what we do" jumps here. */}
      <section id={whatWeDo.id} className="scroll-mt-20 bg-accent/[0.06] py-section">
        <Container>
          <ParentSectionHeading eyebrow={whatWeDo.eyebrow} headingStart={whatWeDo.headingStart} headingItalic={whatWeDo.headingItalic} />
          <ul className="mt-content list-none divide-y divide-ink/12 border-y border-ink/12 p-0">
            {whatWeDo.blocks.map((block) => (
              <li key={block.title} className="grid grid-cols-1 gap-3 py-8 md:grid-cols-[2fr_3fr] md:gap-10 lg:gap-14 lg:py-10 xl:gap-20">
                <h3 className="max-w-[400px] text-balance text-[24px] font-light leading-[1.25] tracking-[-0.01em] text-ink md:text-[28px]">
                  {block.title}
                </h3>
                <div>
                  <p className="max-w-[640px] text-[17px] leading-[1.65] text-ink/75 md:text-[18px]">{block.text}</p>
                  {block.toConfirm && <ParentToConfirm className="mt-4">{block.toConfirm}</ParentToConfirm>}
                  {block.link && (
                    <Link
                      href={block.link.href}
                      className="mt-5 inline-block text-[16px] font-medium text-accent underline decoration-transparent underline-offset-2 transition-colors hover:decoration-accent focus-visible:decoration-accent"
                    >
                      {block.link.label}
                      <span aria-hidden="true"> →</span>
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
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              {team.photo ? (
                <Image src={team.photo.src} alt={team.photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-accent/[0.09] p-6">
                  <ParentToConfirm>{team.photoToConfirm}</ParentToConfirm>
                </div>
              )}
            </div>
            <div>
              <ParentSectionHeading eyebrow={team.eyebrow} headingStart={team.headingStart} headingItalic={team.headingItalic} />
              <ParentToConfirm className="mt-lead">{team.toConfirm}</ParentToConfirm>
            </div>
          </Container>
        </section>
      )}

      {/* 07 What happens when you get in touch */}
      <section className="bg-paper py-section">
        <Container>
          <ParentSectionHeading eyebrow={steps.eyebrow} headingStart={steps.headingStart} headingItalic={steps.headingItalic} />
          <ParentToConfirm className="mt-lead">{steps.toConfirm}</ParentToConfirm>
          <ParentSteps steps={steps.items} />
        </Container>
      </section>

      {/* 08 The closing band, as on the product pages */}
      <ParentEnquiryBand />
    </>
  );
}
