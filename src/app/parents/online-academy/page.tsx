import type { Metadata } from "next";
import MinervaContent from "@/components/minerva/MinervaContent";
import GecContent from "@/components/gec-academy/GecContent";
import OnlineAcademySwitch from "@/components/parents/OnlineAcademySwitch";
import OnlineAcademyHero from "@/components/parents/OnlineAcademyHero";
import { onlineAcademyHero } from "@/content/parents";
import { buildWorldMap } from "@/lib/parent-map";

export const metadata: Metadata = {
  title: "Online Academy | 8billionideas",
  description: onlineAcademyHero.lead,
  robots: { index: false, follow: false },
};

// /parents/online-academy: a homepage-style hero, then the /minerva or /gec-academy content (the same
// components those pages use), chosen by the parent's stored region. The map for the chooser (shown
// when no region is stored) is built here on the server.
export default function OnlineAcademyPage() {
  return (
    <OnlineAcademySwitch
      hero={<OnlineAcademyHero />}
      mva={<MinervaContent />}
      gec={<GecContent />}
      map={buildWorldMap()}
    />
  );
}
