import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import RegionChooser from "@/components/parents/RegionChooser";
import { parentsHero } from "@/content/parents";
import { buildWorldMap } from "@/lib/parent-map";

export const metadata: Metadata = {
  title: "For parents | 8billionideas",
  description: parentsHero.lead,
  robots: { index: false, follow: false },
};

// /parents: where the parent is based decides which Online Academy they see (src/content/parents.ts).
// The map is built here on the server, so the browser gets only the region shapes.
export default function ParentsPage() {
  const map = buildWorldMap();
  return (
    <section className="bg-paper py-section">
      <Container>
        <p className="text-[12px] uppercase tracking-[0.25em] text-accent">{parentsHero.eyebrow}</p>
        <h1 className="mt-eyebrow max-w-[760px] text-balance text-[40px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
          {parentsHero.headingStart} <em className="text-accent">{parentsHero.headingEnd}</em>
        </h1>
        <p className="mt-lead max-w-[640px] text-[20px] leading-[1.5] text-ink">{parentsHero.lead}</p>
        <div className="mt-content">
          <RegionChooser map={map} />
        </div>
      </Container>
    </section>
  );
}
