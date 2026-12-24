import { notFound } from "next/navigation";
import PagePlaceholder from "@/components/PagePlaceholder";
import { courses } from "@/content/courses";
import { SHOW_UNFINISHED_PAGES } from "@/lib/site-config";

export default function CoursesPage() {
  if (!SHOW_UNFINISHED_PAGES) notFound();
  return <PagePlaceholder {...courses} />;
}
