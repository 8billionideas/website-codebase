"use client";

import { useSearchParams } from "next/navigation";
import ContactBlock from "@/components/enquiry/ContactBlock";
import { ENQUIRY_FORM_NAMES, type EnquiryTopic } from "@/lib/site-config";

// The contact block on /contact. ?topic= (added by "Request a demo" and similar buttons, see
// contactHref) sets the enquiry's name in the GA events.
export default function ContactCard() {
  const requested = useSearchParams().get("topic");
  const topic = requested && Object.hasOwn(ENQUIRY_FORM_NAMES, requested) ? (requested as EnquiryTopic) : "contact";
  return <ContactBlock topic={topic} card className="mx-auto max-w-[640px]" />;
}
