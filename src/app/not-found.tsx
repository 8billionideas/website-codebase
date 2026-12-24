import type { Metadata } from "next";
import NotFoundContent from "@/components/shared/NotFoundContent";
import { NOT_FOUND_META } from "@/content/page-meta";
import { sharingTags } from "@/lib/page-metadata";

// The site's 404 (unknown /families addresses have their own). Next.js adds noindex itself.
export const metadata: Metadata = {
  ...NOT_FOUND_META,
  ...sharingTags(NOT_FOUND_META),
};

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Qualifications", href: "/qualifications" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return <NotFoundContent links={LINKS} />;
}
