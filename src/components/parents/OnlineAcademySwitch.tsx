"use client";

import { useState, type ReactNode } from "react";
import Container from "@/components/layout/Container";
import LocationSection from "@/components/parents/LocationSection";
import RegionChooser from "@/components/parents/RegionChooser";
import { regionChooser } from "@/content/parents";
import type { WorldMapData } from "@/lib/parent-map";
import { useParentRegion } from "@/lib/parent-region";

// /parents/online-academy: the Online Academy for the parent's stored region – the /minerva content for
// Minerva Virtual Academy regions, the /gec-academy content for GEC Academy (China) – straight away,
// under a slim "You’re in: UK · Change location" bar. With no region yet (or after "Change location"),
// the /parents location section (map, pills, dropdown) comes instead, and choosing a region there
// shows its content straight away. Both contents are rendered on the server and passed in.
export default function OnlineAcademySwitch({
  mva,
  gec,
  map,
}: {
  mva: ReactNode;
  gec: ReactNode;
  map: WorldMapData;
}) {
  const region = useParentRegion();
  const [changing, setChanging] = useState(false);

  // Not known until the page hydrates (it's in localStorage): hold the space rather than flash the
  // chooser.
  if (region === undefined) return <div className="min-h-[70vh] bg-paper" aria-busy="true" />;

  if (region === null || changing) {
    return (
      <LocationSection>
        <RegionChooser
          map={map}
          onChosen={() => {
            setChanging(false);
            window.scrollTo({ top: 0 });
          }}
        />
      </LocationSection>
    );
  }

  return (
    <>
      <div className="border-b border-surface bg-paper">
        <Container className="flex flex-wrap items-center gap-x-2 py-2 text-[13px] text-ink/65">
          <p>
            {regionChooser.confirmation} <span className="font-medium text-ink">{region.label}</span>
          </p>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => {
              setChanging(true);
              window.scrollTo({ top: 0 });
            }}
            className="cursor-pointer underline underline-offset-4 transition-colors hover:text-ink"
          >
            {regionChooser.changeLocation}
          </button>
        </Container>
      </div>
      {region.programme === "gec" ? gec : mva}
    </>
  );
}
