import { notFound } from "next/navigation";
import PagePlaceholder from "@/components/PagePlaceholder";
import { findOutMore } from "@/content/findOutMore";
import { SHOW_UNFINISHED_PAGES } from "@/lib/site-config";

export default function FindOutMorePage() {
  if (!SHOW_UNFINISHED_PAGES) notFound();
  return <PagePlaceholder {...findOutMore} />;
}
