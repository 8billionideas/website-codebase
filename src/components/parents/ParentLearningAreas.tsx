import Container from "@/components/layout/Container";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentLearningAreaTiles from "@/components/parents/ParentLearningAreaTiles";
import ParentLearningAreaDots from "@/components/parents/ParentLearningAreaDots";
import { parentLearningAreas } from "@/content/families";

// "Eight learning areas to explore", just before "Eight skills your child will build": on /families
// (light mint) the logo's eight dots beside a compact panel; on /families/online-academy (paper) tiles
// that open a panel. Both show each area's detail and the skills it builds most.
export default function ParentLearningAreas({ tone = "mint", variant }: { tone?: "mint" | "paper"; variant: "dots" | "tiles" }) {
  const { eyebrow, headingStart, headingItalic, lead } = parentLearningAreas;
  return (
    <section className={`${tone === "mint" ? "bg-accent/[0.06]" : "bg-paper"} py-section-tight`}>
      <Container>
        <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} lead={lead} />
        <div className="mt-content">
          {variant === "dots" ? <ParentLearningAreaDots /> : <ParentLearningAreaTiles />}
        </div>
      </Container>
    </section>
  );
}
