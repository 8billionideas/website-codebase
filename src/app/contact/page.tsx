import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import OfficesSection from "@/components/contact/OfficesSection";
import EnquiryEmail from "@/components/enquiry/EnquiryEmail";
import { EMAIL_SUBJECTS, FORMS_ENABLED } from "@/lib/site-config";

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
        <section id="contact" className="bg-paper pb-section">
          <div className="mx-auto max-w-[1196px] px-6 md:px-12">
            <EnquiryEmail
              subject={EMAIL_SUBJECTS.contact}
              eventParams={{ form_name: "contact" }}
              card
              showPeople
              className="mx-auto max-w-[640px]"
            />
          </div>
        </section>
      )}
      <OfficesSection />
    </>
  );
}
