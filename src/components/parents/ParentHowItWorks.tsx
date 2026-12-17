import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";
import { parentHowItWorks } from "@/content/parents";

// "How it works": a full-width navy band, centred, before the closing enquiry band (with the site's
// thin divider between the two dark sections). The email address is plain, selectable text.
export default function ParentHowItWorks() {
  return (
    <>
      <section className="bg-ink py-section-tight">
        <Container>
          <div className="mx-auto max-w-[760px] text-center">
            <h2 className="text-balance text-[34px] font-light leading-[1.15] tracking-[-0.01em] text-white md:text-[48px]">
              {parentHowItWorks.heading}
            </h2>
            <p className="mx-auto mt-lead max-w-[680px] text-[17px] leading-[1.65] text-white/85 md:text-[18px]">
              {parentHowItWorks.text}
            </p>
            <div className="mt-8 flex justify-center">
              <EnquireButton className="w-full sm:w-auto">{parentHowItWorks.cta}</EnquireButton>
            </div>
          </div>
        </Container>
      </section>
      <div className="h-px w-full bg-ink" aria-hidden="true">
        <div className="h-full bg-white/10" />
      </div>
    </>
  );
}
