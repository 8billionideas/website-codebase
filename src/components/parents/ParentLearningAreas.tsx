import { ArrowDown } from "lucide-react";
import Container from "@/components/layout/Container";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentTextList from "@/components/parents/ParentTextList";
import { parentLearningAreas } from "@/content/parents";

// "Eight learning areas, one set of skills", just before "Eight skills your child will build" on
// /parents (light mint) and /parents/online-academy (paper): a two-column text list, then a line
// leading into the skills.
export default function ParentLearningAreas({ tone = "mint" }: { tone?: "mint" | "paper" }) {
  const { eyebrow, headingStart, headingItalic, lead, areas, comingSoon, linkLine } = parentLearningAreas;
  return (
    <section className={`${tone === "mint" ? "bg-accent/[0.06]" : "bg-paper"} py-section-tight`}>
      <Container>
        <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} lead={lead} />
        <div className="mt-content">
          <ParentTextList
            items={areas.map((area) => ({ name: area.name, text: area.text, tag: area.comingSoon ? comingSoon : undefined }))}
          />
        </div>
        <p className="mt-6 flex items-center gap-2 text-[16px] leading-[1.5] text-ink">
          <ArrowDown className="h-4 w-4 shrink-0 text-accent-strong" strokeWidth={1.5} aria-hidden="true" />
          {linkLine}
        </p>
      </Container>
    </section>
  );
}
