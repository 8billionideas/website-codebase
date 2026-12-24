import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/contact");

export default function ContactPage() {
  return <ContactContent />;
}
