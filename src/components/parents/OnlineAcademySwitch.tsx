"use client";

import { useState, type ReactNode } from "react";
import Container from "@/components/layout/Container";
import RegionChooser from "@/components/parents/RegionChooser";
import { parentsHero, regionChooser } from "@/content/parents";
import { useParentRegion } from "@/lib/parent-region";

// /parents/online-academy: the Online Academy for the parent's stored region – the /minerva content
// for Minerva Virtual Academy regions, the /gec-academy content for GEC Academy (China). With no
// region yet (or after "Change location"), the dropdown chooser comes first. Both contents are
// rendered on the server and passed in; only the chosen one is shown.
export default function OnlineAcademySwitch({ mva, gec }: { mva: ReactNode; gec: ReactNode }) {
  const region = useParentRegion();
  const [changing, setChanging] = useState(false);

  // Not known until the page hydrates (it's in localStorage): hold the space rather than flash the
  // chooser.
  if (region === undefined) return <div className="min-h-[70vh] bg-paper" aria-busy="true" />;

  if (region === null || changing) {
    return (
      <section className="bg-paper py-section">
        <Container>
          <p className="text-[12px] uppercase tracking-[0.25em] text-accent">{parentsHero.eyebrow}</p>
          <h1 className="mt-eyebrow max-w-[760px] text-balance text-[40px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
            {parentsHero.headingStart} <em className="text-accent">{parentsHero.headingEnd}</em>
          </h1>
          <p className="mt-lead max-w-[640px] text-[20px] leading-[1.5] text-ink">{parentsHero.lead}</p>
          <div className="mt-content">
            <RegionChooser confirm={false} onChosen={() => setChanging(false)} />
          </div>
        </Container>
      </section>
    );
  }

  return (
    <>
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
      {region.programme === "gec" ? gec : mva}
    </>
  );
}
