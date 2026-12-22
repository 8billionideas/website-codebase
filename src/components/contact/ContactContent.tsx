import { Suspense } from "react";
import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import OfficesSection from "@/components/contact/OfficesSection";
import ContactCard from "@/components/contact/ContactCard";
import ContactBlock from "@/components/enquiry/ContactBlock";
import { FORMS_ENABLED } from "@/lib/site-config";

// The body of the Contact us page, shared by /contact and /families/contact (the parent side shows the
// same page inside its own header and nav, and tags its enquiries via pageName). One source of truth.
export default function ContactContent({ pageName }: { pageName?: string }) {
  return (
    <>
      <ContactHero />
      {FORMS_ENABLED ? (
        <ContactSection pageName={pageName} />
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
