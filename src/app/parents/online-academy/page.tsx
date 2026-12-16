import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import ParentPageHero from "@/components/parents/ParentPageHero";
import RegionEnquirySection from "@/components/parents/RegionEnquirySection";
import { parentsOnlineAcademyPage } from "@/content/parents";
import { buildWorldMap } from "@/lib/parent-map";

export const metadata: Metadata = {
  title: parentsOnlineAcademyPage.metaTitle,
  description: parentsOnlineAcademyPage.lead,
  robots: { index: false, follow: false },
};

// /parents/online-academy: the hero, "How it works", then "Where are you in the world?" – choosing a
// region opens the enquiry pop-up with "Interested in" set to the Online Academy. The map is built here
// on the server.
export default function ParentsOnlineAcademyPage() {
  const { howItWorks } = parentsOnlineAcademyPage;
  return (
    <div className="bg-paper">
      <ParentPageHero
        eyebrow={parentsOnlineAcademyPage.eyebrow}
        headingStart={parentsOnlineAcademyPage.headingStart}
        headingItalic={parentsOnlineAcademyPage.headingItalic}
        lead={parentsOnlineAcademyPage.lead}
      />

      <section className="bg-accent/[0.06] py-section">
        <Container>
          <h2 className="text-balance text-[32px] font-light leading-[1.15] tracking-[-0.01em] text-ink md:text-[44px]">
            {howItWorks.heading}
          </h2>
          <p className="mt-lead max-w-[760px] text-[18px] leading-[1.6] text-ink/75">{howItWorks.text}</p>
        </Container>
      </section>

      <RegionEnquirySection map={buildWorldMap()} interest="online-academy" />
    </div>
  );
}
