import type { ReactNode } from "react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import { parentsHero } from "@/content/parents";

// The "where are you based?" section on /parents (and on /parents/online-academy before a region is
// chosen): a soft photo behind the centred heading that fades to paper, so the map below sits on a
// clean background, then the chooser (map, pills, dropdown) in a wider frame than the normal container
// (up to 1280px of map). Centred by request (Cam, December 2026) – an exception to the site's
// left-aligned section text, for the parent-facing side only. The eyebrow and the italic phrase are
// violet here, not the usual accent green (Cam, December 2026); the map stays green.
export default function LocationSection({ children }: { children: ReactNode }) {
  return (
    <section className="bg-paper pb-section">
      <div className="relative overflow-hidden">
        <Image
          src={parentsHero.image.src}
          alt={parentsHero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        {/* An even paper wash for readable text, then a fade to solid paper towards the map. Strong
            enough that the small violet eyebrow passes WCAG AA (4.5:1) over every part of the photo. */}
        <div className="absolute inset-0 bg-paper/75" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/50 via-paper/55 to-paper" aria-hidden="true" />
        <Container className="relative pt-section pb-content text-center md:pb-section">
          <p className="text-[12px] uppercase tracking-[0.25em] text-brand">{parentsHero.eyebrow}</p>
          <h1 className="mx-auto mt-eyebrow max-w-[720px] text-balance text-[40px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
            {parentsHero.headingStart} <em className="text-brand">{parentsHero.headingEnd}</em>
          </h1>
          <p className="mx-auto mt-lead max-w-[620px] text-pretty text-[18px] leading-[1.6] text-ink md:text-[20px]">
            {parentsHero.lead}
          </p>
        </Container>
      </div>
      <div className="mx-auto max-w-[1344px] px-6 md:px-8">{children}</div>
    </section>
  );
}
