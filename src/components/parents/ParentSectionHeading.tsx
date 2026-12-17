import type { ReactNode } from "react";

// The site's section heading pattern for the parent pages: an optional eyebrow, a light-weight H2 whose
// final phrase is italic accent green, and an optional lead. "dark" is for the navy bands.
export default function ParentSectionHeading({
  eyebrow,
  headingStart,
  headingItalic,
  lead,
  tone = "light",
  centred = false,
  id,
}: {
  eyebrow?: string;
  headingStart: string;
  headingItalic?: string;
  lead?: ReactNode;
  tone?: "light" | "dark";
  centred?: boolean;
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={centred ? "mx-auto max-w-[760px] text-center" : ""}>
      {eyebrow && <p className="mb-eyebrow text-[12px] uppercase tracking-[0.25em] text-accent">{eyebrow}</p>}
      <h2
        id={id}
        className={`text-balance text-[32px] font-light leading-[1.15] tracking-[-0.01em] md:text-[48px] ${
          dark ? "text-white" : "text-ink"
        } ${centred ? "" : "max-w-[880px]"}`}
      >
        {headingStart}
        {headingItalic && (
          <>
            {" "}
            <em className="text-accent">{headingItalic}</em>
          </>
        )}
      </h2>
      {lead && (
        <p
          className={`mt-lead text-[18px] leading-[1.6] ${dark ? "text-white/80" : "text-ink/70"} ${
            centred ? "mx-auto max-w-[680px]" : "max-w-[760px]"
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
