import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Container from "@/components/layout/Container";
import FamiliesGetInTouch from "@/components/parents/FamiliesGetInTouch";
import ParentPageHero from "@/components/parents/ParentPageHero";
import { parentsContactPage } from "@/content/families";
import { FAMILIES_ENQUIRY_FORM_ENABLED } from "@/lib/site-config";

// Loaded only when it's shown.
const ParentEnquiryForm = dynamic(() => import("@/components/parents/ParentEnquiryForm"));

export const metadata: Metadata = {
  title: parentsContactPage.metaTitle,
  description: parentsContactPage.metaDescription,
  alternates: { canonical: "/families/contact" },
};

// /families/contact, where every families enquiry button goes: "Get in touch" with the address to copy.
// While FAMILIES_ENQUIRY_FORM_ENABLED is true it's the parent enquiry form instead (the same form as the
// "Enquire now" pop-up; "Interested in" starts empty).
export default function ParentsContactPage() {
  if (!FAMILIES_ENQUIRY_FORM_ENABLED) return <FamiliesGetInTouch />;
  return (
    <div className="bg-paper">
      <ParentPageHero
        eyebrow={parentsContactPage.eyebrow}
        headingStart={`${parentsContactPage.headingStart} ${parentsContactPage.headingItalic}`}
        lead={parentsContactPage.formLead}
        enquire={false}
      />
      <section className="pt-content pb-section">
        <Container>
          <div className="max-w-[760px]">
            <ParentEnquiryForm initialInterest="" pageName="Contact us" />
          </div>
        </Container>
      </section>
    </div>
  );
}
