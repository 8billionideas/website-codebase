import { notFound } from "next/navigation";
import PagePlaceholder from "@/components/PagePlaceholder";
import { deliverySupport } from "@/content/deliverySupport";
import { SHOW_UNFINISHED_PAGES } from "@/lib/site-config";

export default function DeliverySupportPage() {
  if (!SHOW_UNFINISHED_PAGES) notFound();
  return <PagePlaceholder {...deliverySupport} />;
}
