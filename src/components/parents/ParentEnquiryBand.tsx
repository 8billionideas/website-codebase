import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";
import { parentEnquiryBand } from "@/content/families";

// The closing band on /families, /families/international-gcse and /families/online-academy: a full-width
// ink band (centred, like the schools pages' closing band) whose "Enquire now" opens the enquiry
// pop-up, with "Interested in" set by the page.
export default function ParentEnquiryBand() {
  return (
    <section className="bg-ink py-section">
      <Container>
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="text-balance text-[34px] font-light leading-[1.15] tracking-[-0.01em] text-white md:text-[48px]">
            {parentEnquiryBand.heading}
          </h2>
          <p className="mx-auto mt-lead max-w-[680px] text-[17px] leading-[1.65] text-white/85 md:text-[18px]">
            {parentEnquiryBand.text}
          </p>
          <div className="mt-8 flex justify-center">
            <EnquireButton className="w-full sm:w-auto">{parentEnquiryBand.cta}</EnquireButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
