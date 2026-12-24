import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site-config";

// Indexable pages only: not the noindex partner pages (/minerva, /money-masters, /gec-academy), the
// noindex parent pages (/families/about, until its copy is confirmed; the hidden /families/camps) or the
// unfinished pages (/courses, /critical-curriculum, /delivery-support, /find-out-more), which are the
// site's 404 while SHOW_UNFINISHED_PAGES (src/lib/site-config.ts) is false.
const PATHS = [
  "/",
  "/curriculum",
  "/qualifications",
  "/pricing",
  "/case-studies",
  ...caseStudies.map((study) => `/case-studies/${study.slug}`),
  "/about",
  "/careers",
  "/resources",
  "/contact",
  "/roar",
  "/cv-workshop",
  "/privacy-policy",
  "/families",
  "/families/international-gcse",
  "/families/online-academy",
  "/families/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: path === "/" ? SITE_URL : `${SITE_URL}${path}` }));
}
