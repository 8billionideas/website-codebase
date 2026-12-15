import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";

// /parents/contact: the Contact us page (the same content and HubSpot form as /contact) inside the
// parent header and nav. Enquiries are recorded in HubSpot with the page name "Parents – Contact us".
// Not indexed; the canonical is /contact.
export const metadata: Metadata = {
  title: "Contact us | 8billionideas",
  description: "Get in touch with the 8billionideas team about bringing future-focused learning to your school.",
  alternates: { canonical: "/contact" },
  robots: { index: false, follow: false },
};

export default function ParentsContactPage() {
  return <ContactContent pageName="Parents – Contact us" />;
}
