import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";

// The hero on /parents/international-gcse, /parents/online-academy and /parents/contact: eyebrow,
// heading (its final phrase, if given, in italic accent green) and a lead – left-aligned, as on the
// rest of the site – with an "Enquire now" button unless it's turned off.
export default function ParentPageHero({
  eyebrow,
  headingStart,
  headingItalic,
  lead,
  enquire = true,
}: {
  eyebrow: string;
  headingStart: string;
  headingItalic?: string;
  lead: string;
  enquire?: boolean;
}) {
  return (
    <section className="bg-paper pt-section pb-content">
      <Container>
        <p className="text-[12px] uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
        <h1 className="mt-eyebrow max-w-[880px] text-balance text-[40px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
          {headingStart}
          {headingItalic && (
            <>
              {" "}
              <em className="text-accent">{headingItalic}</em>
            </>
          )}
        </h1>
        <p className="mt-lead max-w-[640px] text-[18px] leading-[1.6] text-ink/75 md:text-[20px]">{lead}</p>
        {enquire && <EnquireButton className="mt-8 w-full sm:w-auto" />}
      </Container>
    </section>
  );
}
