"use client";

import { useState, type ReactNode } from "react";
import Container from "@/components/layout/Container";
import LocationSection from "@/components/parents/LocationSection";
import RegionChooser from "@/components/parents/RegionChooser";
import { regionChooser } from "@/content/parents";
import type { WorldMapData } from "@/lib/parent-map";
import { useParentRegion } from "@/lib/parent-region";

// /parents/online-academy: the hero, the "You’re in" bar, then the Online Academy for the parent's
// stored region – the /minerva content for Minerva Virtual Academy regions, the /gec-academy content
// for GEC Academy (China). With no region yet (or after "Change location"), the /parents location
// section (map, pills, dropdown) comes first instead. The hero and both contents are rendered on the server and passed in.
export default function OnlineAcademySwitch({
  hero,
  mva,
  gec,
  map,
}: {
  hero: ReactNode;
  mva: ReactNode;
  gec: ReactNode;
  map: WorldMapData;
}) {
  const region = useParentRegion();
  const [changing, setChanging] = useState(false);

  // Not known until the page hydrates (it's in localStorage): show the hero and hold the space below,
  // rather than flash the chooser.
  if (region === undefined)
    return (
      <>
        {hero}
        <div className="min-h-[50vh] bg-paper" aria-busy="true" />
      </>
    );

  if (region === null || changing) {
    return (
      <LocationSection>
        <RegionChooser map={map} confirm={false} onChosen={() => setChanging(false)} />
      </LocationSection>
    );
  }

  return (
    <>
      {hero}
      <div className="border-b border-surface bg-paper">
        <Container className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 text-[14px] text-ink/70">
          <p>
            {regionChooser.confirmation} <span className="font-medium text-ink">{region.label}</span>
          </p>
          <button
            type="button"
            onClick={() => {
              setChanging(true);
              window.scrollTo({ top: 0 });
            }}
            className="cursor-pointer text-ink/65 underline underline-offset-4 transition-colors hover:text-ink"
          >
            {regionChooser.changeLocation}
          </button>
        </Container>
      </div>
      <div id="programme" className="scroll-mt-4">
        {region.programme === "gec" ? gec : mva}
      </div>
    </>
  );
}
