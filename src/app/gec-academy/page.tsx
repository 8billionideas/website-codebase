import type { Metadata } from "next";
import GecContent from "@/components/gec-academy/GecContent";
import { GEC_PAGE_INDEXABLE } from "@/content/gec-academy";
import { pageMetadata } from "@/lib/page-metadata";

// GEC Academy × 8billionideas: the content of the landing page in github.com/8billionideas/
// gecx8billionideas, set in the site's design on light backgrounds only (paper and mint bands, ink
// text; no white text anywhere), with the site's buttons, cards, pills and FAQ. Not linked from
// anywhere on the site (December 2026); noindex and out of the sitemap. Ends with its own closing band in the layout of "Book a
// demonstration" (the site band is hidden here; see layout.tsx).
export const metadata: Metadata = pageMetadata("/gec-academy", { index: GEC_PAGE_INDEXABLE });

export default function GecAcademyPage() {
  return <GecContent />;
}
