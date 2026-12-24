import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { familiesNotFoundMetadata } from "@/lib/page-metadata";

// Every unknown address under /families, so it gets the families 404 (../not-found.tsx). Without this,
// Next.js answers with the site-wide 404, built in advance with the schools header; the browser then
// switched it to the families one, which React reported as an error in the console.
export const metadata: Metadata = familiesNotFoundMetadata;

export default function UnknownFamiliesPage() {
  notFound();
}
