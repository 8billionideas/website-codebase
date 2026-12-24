import type { Metadata } from "next";
import { PAGE_META, SHARE_IMAGE, type PageMeta, type PagePath } from "@/content/page-meta";

// The Open Graph and X (Twitter) card tags, for the preview shown when a page is shared. Image and page
// addresses are completed with metadataBase (the root layout), so they always point to the live site.
export function sharingTags({ title, description }: PageMeta, path?: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: "8billionideas",
      locale: "en_GB",
      title,
      description,
      ...(path ? { url: path } : {}),
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: SHARE_IMAGE.url, alt: SHARE_IMAGE.alt }],
    },
  };
}

// A page's full metadata, from its entry in src/content/page-meta.ts. index: false is for the partner
// pages that stay out of search engines (they have no canonical address either).
export function pageMetadata(path: PagePath, { index = true }: { index?: boolean } = {}): Metadata {
  const { title, description } = PAGE_META[path];
  return {
    title,
    description,
    ...(index ? { alternates: { canonical: path } } : { robots: { index: false, follow: false } }),
    ...sharingTags({ title, description }, path),
  };
}
