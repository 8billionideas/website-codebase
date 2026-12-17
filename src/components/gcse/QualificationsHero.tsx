import Image from "next/image";
import type { ReactNode } from "react";
import Container from "@/components/layout/Container";
import { Eyebrow } from "@/components/home/SectionHeading";

// The /qualifications hero: the full-width photo with its ink overlays and the left-aligned text.
// Shared with /parents/international-gcse, so both stay identical in layout; only the copy and the
// button differ.
export default function QualificationsHero({
  eyebrow,
  headingLine1,
  headingLine2,
  subline,
  action,
  launchDate = null,
}: {
  eyebrow: string;
  headingLine1: string;
  // Italic accent-green second line.
  headingLine2: string;
  subline: ReactNode;
  action: ReactNode;
  // A date string shows a small "First teaching from" pill above the eyebrow.
  launchDate?: string | null;
}) {
  return (
    <section className="relative flex min-h-[540px] items-center overflow-hidden bg-ink md:min-h-[600px]">
      <Image
        src="/images/gcse-hero.webp"
        alt="Secondary students smiling as they read their qualification results together"
        fill
        priority
        sizes="100vw"
        quality={85}
        className="object-cover object-[75%_center] lg:object-right"
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(22,33,61,0.2)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 lg:hidden"
        style={{ backgroundColor: "rgba(22,33,61,0.75)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 hidden xl:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(22,33,61,0.95) 0%, rgba(22,33,61,0.8) 35%, rgba(22,33,61,0.3) 60%, rgba(22,33,61,0) 80%)",
        }}
        aria-hidden="true"
      />
      {/* 1024–1279px: the text covers more of the photo, so the fade reaches a little further. */}
      <div
        className="absolute inset-0 hidden lg:block xl:hidden"
        style={{
          background:
            "linear-gradient(90deg, rgba(22,33,61,0.95) 0%, rgba(22,33,61,0.85) 40%, rgba(22,33,61,0.5) 65%, rgba(22,33,61,0) 85%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(22,33,61,0) 70%, rgba(22,33,61,1) 100%)",
        }}
        aria-hidden="true"
      />
      <Container className="relative z-10 w-full py-16 md:py-20">
        {launchDate && (
          <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-caption uppercase tracking-[0.2em] text-white/70">
            FIRST TEACHING FROM {launchDate}
          </span>
        )}
        <Eyebrow variant="dark" className={launchDate ? "mt-6" : ""}>
          {eyebrow}
        </Eyebrow>
        <h1 className="mt-4 max-w-[620px] text-[36px] font-light leading-[1.1] tracking-[-0.01em] text-white md:text-[56px]">
          {headingLine1}
          <br />
          <em className="text-accent">{headingLine2}</em>
        </h1>
        <p className="mt-6 max-w-[620px] text-[18px] leading-[1.6] text-white/85">
          {subline}
        </p>
        <div className="mt-8">
          {action}
        </div>
      </Container>
    </section>
  );
}
