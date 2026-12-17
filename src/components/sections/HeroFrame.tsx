import Image from "next/image";
import type { ReactNode } from "react";
import Container from "@/components/layout/Container";

// The homepage hero's frame: the full-width classroom photo with its ink overlays (an even overlay
// below lg, a left-to-right fade from lg) and the left-aligned content container. Used by the homepage
// hero (Hero.tsx) and the /parents/online-academy hero, so both stay identical in layout.
export const HERO_IMAGE = {
  src: "/images/hero-students.webp",
  alt: "Secondary students discussing a project around a classroom table",
};
// The heading and lead styles of the homepage hero.
export const HERO_HEADING = "max-w-[620px] text-display font-light text-white text-balance";
export const HERO_LEAD = "mt-6 max-w-[620px] text-[18px] leading-[1.6] text-white/85 xl:max-w-[560px]";

// image: the parent pages can pass their own photo (the homepage's by default).
export default function HeroFrame({
  children,
  image = HERO_IMAGE,
}: {
  children: ReactNode;
  image?: { src: string; alt: string };
}) {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden md:min-h-[640px]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        quality={85}
        className="object-cover object-[70%_center] lg:object-right"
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
            "linear-gradient(90deg, rgba(22,33,61,0.95) 0%, rgba(22,33,61,0.85) 35%, rgba(22,33,61,0.35) 60%, rgba(22,33,61,0) 80%)",
        }}
        aria-hidden="true"
      />
      {/* 1024–1279px: the paragraph covers more of the photo, so the fade reaches further. */}
      <div
        className="absolute inset-0 hidden lg:block xl:hidden"
        style={{
          background:
            "linear-gradient(90deg, rgba(22,33,61,0.95) 0%, rgba(22,33,61,0.88) 50%, rgba(22,33,61,0.6) 70%, rgba(22,33,61,0) 92%)",
        }}
        aria-hidden="true"
      />
      <Container className="relative z-10 w-full py-16 text-left md:py-20">{children}</Container>
    </section>
  );
}
