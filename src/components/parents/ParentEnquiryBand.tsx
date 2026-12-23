import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";
import { parentEnquiryBand, type ParentInterest } from "@/content/families";

// The closing band on /families, /families/international-gcse and /families/online-academy: a full-width
// ink band (centred, like the schools pages' closing band) whose button opens the enquiry pop-up, with
// "Interested in" set by the page unless the band sets it. /families gives its own heading (its final
// phrase in italic, the lighter violet), line, button label and interest ("Not sure yet"); the product
// pages use the default, "Not sure which route is right? *We'll help you choose*".
export default function ParentEnquiryBand({
  headingStart = parentEnquiryBand.headingStart,
  headingItalic = parentEnquiryBand.headingItalic,
  text = parentEnquiryBand.text,
  cta = parentEnquiryBand.cta,
  interest,
}: {
  headingStart?: string;
  headingItalic?: string;
  text?: string;
  cta?: string;
  interest?: ParentInterest;
} = {}) {
  return (
    <section className="bg-ink py-section">
      <Container>
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="text-balance text-[34px] font-light leading-[1.15] tracking-[-0.01em] text-white md:text-[48px]">
            {headingStart}
            {headingItalic && (
              <>
                {" "}
                <em className="text-accent-on-dark">{headingItalic}</em>
              </>
            )}
          </h2>
          <p className="mx-auto mt-lead max-w-[680px] text-[17px] leading-[1.65] text-white/85 md:text-[18px]">{text}</p>
          <div className="mt-8 flex justify-center">
            <EnquireButton className="w-full sm:w-auto" interest={interest}>
              {cta}
            </EnquireButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
