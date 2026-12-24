import type { Metadata } from "next";
import NotFoundContent from "@/components/shared/NotFoundContent";
import { familiesNotFoundMetadata } from "@/lib/page-metadata";

// The families 404, in the families layout: its colours, header and footer. Shown by [...slug] for unknown
// /families addresses, and by the hidden /families/camps.
export const metadata: Metadata = familiesNotFoundMetadata;

const LINKS = [
  { label: "Families home", href: "/families" },
  { label: "International GCSE", href: "/families/international-gcse" },
  { label: "Online Academy", href: "/families/online-academy" },
  { label: "About us", href: "/families/about" },
  { label: "Contact us", href: "/families/contact" },
];

export default function FamiliesNotFound() {
  return <NotFoundContent links={LINKS} />;
}
