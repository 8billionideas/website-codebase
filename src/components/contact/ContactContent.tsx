import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import OfficesSection from "@/components/contact/OfficesSection";
import EnquiryEmail from "@/components/enquiry/EnquiryEmail";
import { EMAIL_SUBJECTS, FORMS_ENABLED } from "@/lib/site-config";

// The body of the Contact us page, shared by /contact and /families/contact (the parent side shows the
// same page inside its own header and nav, and tags its enquiries via pageName). One source of truth.
export default function ContactContent({ pageName }: { pageName?: string }) {
  return (
    <>
      <ContactHero />
      {FORMS_ENABLED ? (
        <ContactSection pageName={pageName} />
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
