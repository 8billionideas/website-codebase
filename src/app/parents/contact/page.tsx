import type { Metadata } from "next";

// /parents/contact: kept (with its "Contact us" link in the parent nav) but blank for now – the parent
// header, switch bar and footer around an empty, normally spaced page (Cam, December 2026). The shared
// contact content (src/components/contact/ContactContent.tsx, with its pageName prop for HubSpot) stays
// for later; /contact is unchanged. Not indexed; the canonical is /contact.
export const metadata: Metadata = {
  title: "Contact us | 8billionideas",
  description: "Get in touch with the 8billionideas team about bringing future-focused learning to your school.",
  alternates: { canonical: "/contact" },
  robots: { index: false, follow: false },
};

export default function ParentsContactPage() {
  return <div className="min-h-[50vh] bg-paper py-section" />;
}
