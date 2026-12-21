import Link from "next/link";
import Container from "@/components/layout/Container";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentLearningAreaTiles from "@/components/parents/ParentLearningAreaTiles";
import ParentLearningAreaDots from "@/components/parents/ParentLearningAreaDots";
import { parentLearningAreas } from "@/content/families";

// The eight learning areas: on /families (light mint) the logo's eight dots beside a compact panel, with
// the page's own heading ("Eight areas. A lifetime of possibilities."), lead and a text link to the
// Online Academy under it; on /families/online-academy (paper) "Eight learning areas to explore" as tiles
// that open a panel. Both show each area's detail and the skills it builds most. id (optional) lets other
// links jump to the section (the Online Academy's "Who it's for" picker).
export default function ParentLearningAreas({
  tone = "mint",
  variant,
  heading,
  link,
  id,
}: {
  tone?: "mint" | "paper";
  variant: "dots" | "tiles";
  heading?: { headingStart: string; headingItalic?: string; lead?: string };
  link?: { label: string; href: string };
  id?: string;
}) {
  const { eyebrow } = parentLearningAreas;
  const { headingStart, headingItalic, lead } = heading ?? parentLearningAreas;
  return (
    <section id={id} className={`${tone === "mint" ? "bg-accent/[0.06]" : "bg-paper"} py-section-tight ${id ? "scroll-mt-20" : ""}`}>
      <Container>
        <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} lead={lead} />
        <div className="mt-content">
          {variant === "dots" ? <ParentLearningAreaDots /> : <ParentLearningAreaTiles />}
        </div>
        {link && (
          <Link
            href={link.href}
            className="mt-8 inline-block text-[16px] font-medium text-accent underline decoration-transparent underline-offset-2 transition-colors hover:decoration-accent focus-visible:decoration-accent"
          >
            {link.label}
            <span aria-hidden="true"> →</span>
          </Link>
        )}
      </Container>
    </section>
  );
}
