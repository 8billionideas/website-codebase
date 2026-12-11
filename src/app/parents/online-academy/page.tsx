import type { Metadata } from "next";
import MinervaContent from "@/components/minerva/MinervaContent";
import GecContent from "@/components/gec-academy/GecContent";
import OnlineAcademySwitch from "@/components/parents/OnlineAcademySwitch";

export const metadata: Metadata = {
  title: "Online Academy | 8billionideas",
  robots: { index: false, follow: false },
};

// /parents/online-academy: the /minerva or /gec-academy content (the same components those pages
// use), chosen by the parent's stored region.
export default function OnlineAcademyPage() {
  return <OnlineAcademySwitch mva={<MinervaContent />} gec={<GecContent />} />;
}
