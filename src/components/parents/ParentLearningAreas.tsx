import Container from "@/components/layout/Container";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentTextList from "@/components/parents/ParentTextList";
import ParentLearningAreaTiles from "@/components/parents/ParentLearningAreaTiles";
import { parentLearningAreas } from "@/content/parents";

// "Eight learning areas to explore", just before "Eight skills your child will build": on /parents
// (light mint) a two-column text list; on /parents/online-academy (paper, interactive) tiles that open
// a panel with each area's detail and the skills it builds most.
export default function ParentLearningAreas({
  tone = "mint",
  interactive = false,
}: {
  tone?: "mint" | "paper";
  interactive?: boolean;
}) {
  const { eyebrow, headingStart, headingItalic, lead, areas } = parentLearningAreas;
  return (
    <section className={`${tone === "mint" ? "bg-accent/[0.06]" : "bg-paper"} py-section-tight`}>
      <Container>
        <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} lead={lead} />
        <div className="mt-content">
          {interactive ? <ParentLearningAreaTiles /> : <ParentTextList items={areas.map(({ name, text }) => ({ name, text }))} />}
        </div>
      </Container>
    </section>
  );
}
