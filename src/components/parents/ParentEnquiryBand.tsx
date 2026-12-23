import Image from "next/image";
import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";
import { parentEnquiryBand, type ParentInterest } from "@/content/families";

// The closing band on /families, /families/international-gcse and /families/online-academy: a full-width
// ink band (centred, like the schools pages' closing band) whose button opens the enquiry pop-up, with
// "Interested in" set by the page unless the band sets it. /families gives its own heading (its final
// phrase in italic, the lighter violet), line, button label and interest ("Not sure yet"); the product
// pages use the default, "Not sure which route is right? *We'll help you choose*".
// image (/families only, Cam, December 2026) is a full-width background with a globe on its right: the text
// sits on the left over its plain side, with the italic phrase in mint. Up to 768px the globe is mostly
// cropped, at the right edge. The plum behind it only shows if the image can't load.
export default function ParentEnquiryBand({
  headingStart = parentEnquiryBand.headingStart,
  headingItalic = parentEnquiryBand.headingItalic,
  text = parentEnquiryBand.text,
  cta = parentEnquiryBand.cta,
  interest,
  image,
}: {
  headingStart?: string;
  headingItalic?: string;
  text?: string;
  cta?: string;
  interest?: ParentInterest;
  image?: string;
} = {}) {
  return (
    <section className={image ? "relative isolate overflow-hidden bg-dark py-section" : "bg-ink py-section"}>
      {image && (
        // sizes: on narrow screens the image is as tall as the section, so it's wider than the screen.
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 768px) 240vw, 100vw"
          className="-z-10 object-cover object-[72%_50%] min-[769px]:object-right"
        />
      )}
      <Container>
        <div className={image ? "max-w-[560px] xl:max-w-[620px]" : "mx-auto max-w-[760px] text-center"}>
          <h2 className="text-balance text-[34px] font-light leading-[1.15] tracking-[-0.01em] text-white md:text-[48px]">
            {headingStart}
            {headingItalic && (
              <>
                {" "}
                <em className={image ? "text-action" : "text-accent-on-dark"}>{headingItalic}</em>
              </>
            )}
          </h2>
          <p className={`mt-lead text-[17px] leading-[1.65] md:text-[18px] ${image ? "text-white" : "mx-auto max-w-[680px] text-white/85"}`}>{text}</p>
          <div className={`mt-8 flex ${image ? "" : "justify-center"}`}>
            <EnquireButton className="w-full sm:w-auto" interest={interest}>
              {cta}
            </EnquireButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
