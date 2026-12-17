import Container from "@/components/layout/Container";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentLearningAreaTiles from "@/components/parents/ParentLearningAreaTiles";
import ParentLearningAreaWheel from "@/components/parents/ParentLearningAreaWheel";
import { parentLearningAreas } from "@/content/parents";

// "Eight learning areas to explore", just before "Eight skills your child will build": on /parents
// (light mint) a wheel of the eight areas with a centre panel; on /parents/online-academy (paper) tiles
// that open a panel. Both show each area's detail and the skills it builds most.
export default function ParentLearningAreas({ tone = "mint", variant }: { tone?: "mint" | "paper"; variant: "wheel" | "tiles" }) {
  const { eyebrow, headingStart, headingItalic, lead } = parentLearningAreas;
  return (
    <section className={`${tone === "mint" ? "bg-accent/[0.06]" : "bg-paper"} py-section-tight`}>
      <Container>
        <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} lead={lead} />
        <div className="mt-content">
          {variant === "wheel" ? <ParentLearningAreaWheel /> : <ParentLearningAreaTiles />}
        </div>
      </Container>
    </section>
  );
}
