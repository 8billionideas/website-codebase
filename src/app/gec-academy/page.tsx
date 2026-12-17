import type { Metadata } from "next";
import GecContent from "@/components/gec-academy/GecContent";
import { GEC_PAGE_INDEXABLE } from "@/content/gec-academy";

// GEC Academy × 8billionideas: the content of the landing page in github.com/8billionideas/
// gecx8billionideas, set in the site's design on light backgrounds only (paper and mint bands, ink
// text; no white text anywhere), with the site's buttons, cards, pills and FAQ. Not linked from
// anywhere on the site (December 2026); noindex and out of the sitemap. Ends with its own closing band in the layout of "Book a
// demonstration" (the site band is hidden here; see layout.tsx).
export const metadata: Metadata = {
  title: "GEC Academy × 8billionideas | International GCSE Global Skills Projects",
  description:
    "GEC Academy brings the OxfordAQA International GCSE Global Skills Projects, delivered by 8billionideas, to students across China and Asia.",
  robots: GEC_PAGE_INDEXABLE ? undefined : { index: false, follow: false },
};

export default function GecAcademyPage() {
  return <GecContent />;
}
