import { Suspense } from "react";
import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import OfficesSection from "@/components/contact/OfficesSection";
import ContactCard from "@/components/contact/ContactCard";
import ContactBlock from "@/components/enquiry/ContactBlock";
import { FORMS_ENABLED } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact us | 8billionideas",
  description: "Get in touch with the 8billionideas team about bringing future-focused learning to your school.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      {FORMS_ENABLED ? (
        <ContactSection />
      ) : (
        <section id="contact" className="scroll-mt-24 bg-paper pb-section">
          <div className="mx-auto max-w-[1196px] px-6 md:px-12">
            <Suspense fallback={<ContactBlock topic="contact" card className="mx-auto max-w-[640px]" />}>
              <ContactCard />
            </Suspense>
          </div>
        </section>
      )}
      <OfficesSection />
    </>
  );
}
