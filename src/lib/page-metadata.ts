import type { Metadata } from "next";
import {
  FAMILIES_NOT_FOUND_META,
  FAMILIES_SHARE_IMAGE,
  PAGE_META,
  SHARE_IMAGE,
  type PageMeta,
  type PagePath,
  type ShareImage,
} from "@/content/page-meta";

// The Open Graph and X (Twitter) card tags, for the preview shown when a page is shared. Image and page
// addresses are completed with metadataBase (the root layout), so they always point to the live site.
export function sharingTags(
  { title, description }: PageMeta,
  { path, image = SHARE_IMAGE }: { path?: string; image?: ShareImage } = {}
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: "8billionideas",
      locale: "en_GB",
      title,
      description,
      ...(path ? { url: path } : {}),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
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
    ...sharingTags({ title, description }, { path, image: path.startsWith("/families") ? FAMILIES_SHARE_IMAGE : SHARE_IMAGE }),
  };
}

// The families 404's. The pages that call notFound() need it too: once the page has loaded, the browser
// tab takes its title from the page, not from not-found.tsx. Next.js adds noindex itself.
export const familiesNotFoundMetadata: Metadata = {
  ...FAMILIES_NOT_FOUND_META,
  ...sharingTags(FAMILIES_NOT_FOUND_META, { image: FAMILIES_SHARE_IMAGE }),
};
