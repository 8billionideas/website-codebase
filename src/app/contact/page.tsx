import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import OfficesSection from "@/components/contact/OfficesSection";
import GetInTouch from "@/components/contact/GetInTouch";
import { FORMS_ENABLED } from "@/lib/site-config";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      {FORMS_ENABLED ? (
        <>
          <ContactHero />
          <ContactSection />
        </>
      ) : (
        <GetInTouch />
      )}
      <OfficesSection />
    </>
  );
}
