import Image from "next/image";
import Container from "@/components/layout/Container";
import { parentsHub } from "@/content/parents";

// The /parents hero: a soft photo behind the centred heading that fades to paper. Centred by request
// (Cam, December 2026) – an exception to the site's left-aligned section text, for the parent-facing
// side only. The eyebrow is violet (an agreed exception to the usual green, this hero only); the
// heading is ink with its final phrase in italic accent green.
export default function HubHero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <Image
        src={parentsHub.image.src}
        alt={parentsHub.image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_30%]"
      />
      {/* An even paper wash for readable text, then a fade to solid paper. */}
      <div className="absolute inset-0 bg-paper/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-paper/10 via-paper/55 to-paper" aria-hidden="true" />
      <Container className="relative pt-section pb-content text-center md:pb-section">
        <p className="text-[12px] uppercase tracking-[0.25em] text-brand">{parentsHub.eyebrow}</p>
        <h1 className="mx-auto mt-eyebrow max-w-[760px] text-balance text-[44px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[64px]">
          {parentsHub.headingStart} <em className="text-accent">{parentsHub.headingItalic}</em>
        </h1>
        <p className="mx-auto mt-lead max-w-[620px] text-pretty text-[18px] leading-[1.6] text-ink md:text-[20px]">
          {parentsHub.lead}
        </p>
      </Container>
    </section>
  );
}
