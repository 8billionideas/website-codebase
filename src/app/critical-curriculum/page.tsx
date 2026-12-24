import { notFound } from "next/navigation";
import PagePlaceholder from "@/components/PagePlaceholder";
import { criticalCurriculum } from "@/content/criticalCurriculum";
import { SHOW_UNFINISHED_PAGES } from "@/lib/site-config";

export default function CriticalCurriculumPage() {
  if (!SHOW_UNFINISHED_PAGES) notFound();
  return <PagePlaceholder {...criticalCurriculum} />;
}
