import type { ReactNode } from "react";

// The site's section heading pattern for the parent pages: an optional eyebrow, a light-weight H2 whose
// final phrase is italic in the accent colour, and an optional lead. "dark" is for the navy bands (the
// accent's lighter on-dark colour there, for contrast). size="large" is a step up (36/56px, the hero's
// size on desktop), for the two main offers on /parents.
export default function ParentSectionHeading({
  eyebrow,
  headingStart,
  headingItalic,
  lead,
  tone = "light",
  centred = false,
  size = "default",
  id,
}: {
  eyebrow?: string;
  headingStart: string;
  headingItalic?: string;
  lead?: ReactNode;
  tone?: "light" | "dark";
  centred?: boolean;
  size?: "default" | "large";
  id?: string;
}) {
  const dark = tone === "dark";
  const accentText = dark ? "text-accent-on-dark" : "text-accent";
  return (
    <div className={centred ? "mx-auto max-w-[760px] text-center" : ""}>
      {eyebrow && <p className={`mb-eyebrow text-[12px] uppercase tracking-[0.25em] ${accentText}`}>{eyebrow}</p>}
      <h2
        id={id}
        className={`text-balance font-light tracking-[-0.01em] ${
          size === "large" ? "text-[36px] leading-[1.12] md:text-[56px]" : "text-[32px] leading-[1.15] md:text-[48px]"
        } ${
          dark ? "text-white" : "text-ink"
        } ${centred ? "" : "max-w-[880px]"}`}
      >
        {headingStart}
        {headingItalic && (
          <>
            {" "}
            <em className={accentText}>{headingItalic}</em>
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
