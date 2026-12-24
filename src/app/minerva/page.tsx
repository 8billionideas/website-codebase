import type { Metadata } from "next";
import MinervaContent from "@/components/minerva/MinervaContent";
import { pageMetadata } from "@/lib/page-metadata";

// Minerva Virtual Academy (MVA) × 8billionideas: the partnership page, rebuilt from
// minerva8billionideas.vercel.app in the site's design system. Not linked from anywhere on the site
// (December 2026), not indexed and not in the sitemap. Ends with the footer (no demo band; see
// layout.tsx). The onlineacademy@ address is used on this page only.
export const metadata: Metadata = pageMetadata("/minerva", { index: false });

export default function MinervaPage() {
  return <MinervaContent />;
}
