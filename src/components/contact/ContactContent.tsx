import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import OfficesSection from "@/components/contact/OfficesSection";
import GetInTouch from "@/components/contact/GetInTouch";
import { FORMS_ENABLED } from "@/lib/site-config";

// The body of the Contact us page, shared by /contact and /families/contact (the parent side shows the
// same page inside its own header and nav, and tags its enquiries via pageName). One source of truth.
export default function ContactContent({ pageName }: { pageName?: string }) {
  return (
    <>
      {FORMS_ENABLED ? (
        <>
          <ContactHero />
          <ContactSection pageName={pageName} />
        </>
      ) : (
        <GetInTouch />
      )}
      <OfficesSection />
    </>
  );
}
