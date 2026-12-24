import Image from "next/image";
import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import PricingCalculator from "@/components/pricing/PricingCalculator";
import WhatsIncluded from "@/components/pricing/WhatsIncluded";
import Faq from "@/components/sections/Faq";
import { pricing } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Pricing | 8billionideas",
  description:
    "Indicative pricing for the Critical Curriculum and the OxfordAQA International GCSE Global Skills Projects.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  const { hero } = pricing;

  return (
    <div className="bg-paper">
      {/* The photo never sits behind the text: below 1280px it's a band under it, and from 1280px it fills
          the right of the hero, its left edge fading into the paper (as on /resources). */}
      <section className="relative isolate overflow-hidden bg-paper xl:flex xl:min-h-[520px] xl:items-center">
        <Container className="relative z-10 w-full py-16 md:py-20 lg:py-24">
          <div className="max-w-[600px] text-left">
            <p className="text-[12px] uppercase tracking-[0.25em] text-accent-deep">{hero.eyebrow}</p>
            <h1 className="mt-4 text-[36px] font-light leading-[1.1] tracking-[-0.01em] text-ink text-balance md:text-[56px]">
              {hero.headlineLead}
              <br />
              <em className="text-accent-deep">{hero.headlineEmphasis}</em>
            </h1>
            <p className="mt-6 max-w-[560px] text-[18px] leading-[1.6] text-ink/75">{hero.intro}</p>
          </div>
        </Container>
        <div className="relative aspect-[3/2] w-full mix-blend-multiply md:aspect-[2/1] xl:absolute xl:inset-y-0 xl:right-0 xl:left-[calc(50%+40px)] xl:aspect-auto xl:w-auto xl:[mask-image:linear-gradient(to_right,transparent_0%,black_25%)]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            sizes="(min-width: 1280px) 50vw, 100vw"
            className="object-cover object-right"
          />
        </div>
      </section>

      <Container className="pb-22 md:pb-32">
        {/* Combined pricing calculator */}
        <PricingCalculator />
      </Container>

      <WhatsIncluded />

      <Faq includeSchema={false} hideLinksTo="/pricing" tone="paper" />
    </div>
  );
}
