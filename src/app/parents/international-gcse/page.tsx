import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import ParentPageHero from "@/components/parents/ParentPageHero";
import RegionEnquirySection from "@/components/parents/RegionEnquirySection";
import { parentsGcsePage } from "@/content/parents";
import { buildWorldMap } from "@/lib/parent-map";

export const metadata: Metadata = {
  title: parentsGcsePage.metaTitle,
  description: parentsGcsePage.lead,
  robots: { index: false, follow: false },
};

const H2 = "text-balance text-[32px] font-light leading-[1.15] tracking-[-0.01em] text-ink md:text-[44px]";

// /parents/international-gcse: the hero, "What it is" (wording from /qualifications only), "How it
// works for families", then "Where are you in the world?" – choosing a region opens the enquiry pop-up
// with "Interested in" set to the International GCSE. The map is built here on the server.
export default function ParentsInternationalGcsePage() {
  const { about, howItWorks } = parentsGcsePage;
  return (
    <div className="bg-paper">
      <ParentPageHero
        eyebrow={parentsGcsePage.eyebrow}
        headingStart={parentsGcsePage.headingStart}
        headingItalic={parentsGcsePage.headingItalic}
        lead={parentsGcsePage.lead}
      />

      <section className="pb-section">
        <Container>
          <h2 className={H2}>{about.heading}</h2>
          <p className="mt-lead max-w-[760px] text-[18px] leading-[1.6] text-ink/75">{about.text}</p>
          <ul className="mt-content grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
            {about.projects.map((project) => (
              <li key={project.label} className="rounded-xl border border-ink/10 bg-white p-7 md:p-8">
                <p className="text-[12px] uppercase tracking-[0.25em] text-accent">{project.label}</p>
                <p className="mt-4 text-[16px] leading-[1.6] text-ink/80">{project.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-accent/[0.06] py-section">
        <Container>
          <h2 className={H2}>{howItWorks.heading}</h2>
          <p className="mt-lead max-w-[760px] text-[18px] leading-[1.6] text-ink/75">{howItWorks.text}</p>
        </Container>
      </section>

      <RegionEnquirySection map={buildWorldMap()} interest="international-gcse" />
    </div>
  );
}
