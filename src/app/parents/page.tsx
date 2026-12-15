import type { Metadata } from "next";
import LocationSection from "@/components/parents/LocationSection";
import RegionChooser from "@/components/parents/RegionChooser";
import { parentsHero } from "@/content/parents";
import { buildWorldMap } from "@/lib/parent-map";

export const metadata: Metadata = {
  title: parentsHero.metaTitle,
  description: parentsHero.lead,
  robots: { index: false, follow: false },
};

// /parents: where the parent is based decides which Online Academy they see (src/content/parents.ts).
// The map is built here on the server, so the browser gets only the region shapes.
export default function ParentsPage() {
  return (
    <LocationSection>
      <RegionChooser map={buildWorldMap()} />
    </LocationSection>
  );
}
