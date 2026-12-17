import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import ParentPageHero from "@/components/parents/ParentPageHero";
import ParentEnquiryForm from "@/components/parents/ParentEnquiryForm";
import { parentsContactPage } from "@/content/families";

export const metadata: Metadata = {
  title: parentsContactPage.metaTitle,
  description: parentsContactPage.metaDescription,
  alternates: { canonical: "/families/contact" },
};

// /families/contact: "Get in touch" with the parent enquiry form on the page (the same form as the
// "Enquire now" pop-up; "Interested in" starts empty).
export default function ParentsContactPage() {
  return (
    <div className="bg-paper">
      <ParentPageHero
        eyebrow={parentsContactPage.eyebrow}
        headingStart={parentsContactPage.heading}
        lead={parentsContactPage.lead}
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
