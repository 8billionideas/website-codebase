import type { Metadata } from "next";
import { Check } from "lucide-react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import HubHero from "@/components/parents/HubHero";
import ParentSteps from "@/components/parents/ParentSteps";
import ParentEnquiryBand from "@/components/parents/ParentEnquiryBand";
import { parentsHome } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsHome.metaTitle,
  description: parentsHome.metaDescription,
  alternates: { canonical: "/parents" },
};

const H2 = "text-balance text-[32px] font-light leading-[1.15] tracking-[-0.01em] text-ink md:text-[44px]";

// /parents: the hero, the two options side by side (stacked below 768px), "How it works" and the
// closing enquiry band.
export default function ParentsPage() {
  return (
    <div className="bg-paper">
      <HubHero />

      <section id="options" className="scroll-mt-6 pb-section">
        <Container>
          <ul className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
            {parentsHome.options.map((option) => (
              <li key={option.id} className="flex flex-col rounded-xl border border-ink/10 bg-white p-8 md:p-10">
                <h2 className="text-balance text-[30px] font-light leading-[1.15] text-ink md:text-[36px]">{option.heading}</h2>
                <ul className="mt-6 flex list-none flex-col gap-3.5 p-0">
                  {option.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[17px] leading-[1.55] text-ink/80">
                      <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
                        <Check className="h-3.5 w-3.5 text-ink" strokeWidth={2} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Button href={option.href} aria-label={option.ctaLabel} className="w-full sm:w-auto">
                    {option.cta}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-accent/[0.06] py-section">
        <Container>
          <h2 className={H2}>{parentsHome.howItWorksHeading}</h2>
          <ParentSteps className="mt-content" />
        </Container>
      </section>

      <ParentEnquiryBand />
    </div>
  );
}
