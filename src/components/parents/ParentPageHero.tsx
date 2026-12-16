import Container from "@/components/layout/Container";

// The hero on /parents/international-gcse and /parents/online-academy: eyebrow, heading with its final
// phrase in italic accent green, and a lead – left-aligned, as on the rest of the site.
export default function ParentPageHero({
  eyebrow,
  headingStart,
  headingItalic,
  lead,
}: {
  eyebrow: string;
  headingStart: string;
  headingItalic: string;
  lead: string;
}) {
  return (
    <section className="bg-paper pt-section pb-content">
      <Container>
        <p className="text-[12px] uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
        <h1 className="mt-eyebrow max-w-[880px] text-balance text-[40px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
          {headingStart} <em className="text-accent">{headingItalic}</em>
        </h1>
        <p className="mt-lead max-w-[640px] text-[18px] leading-[1.6] text-ink/75 md:text-[20px]">{lead}</p>
      </Container>
    </section>
  );
}
