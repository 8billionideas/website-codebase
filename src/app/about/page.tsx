import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/about");

export default function AboutPage() {
  return <AboutContent />;
}
