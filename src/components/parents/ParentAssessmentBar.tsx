import { parentsGcsePage } from "@/content/families";

// The International GCSE's assessment split as one slim bar (Cam, December 2026), on /families' International
// GCSE pathway card and in the GCSE page's "Real issues, real projects" card: the weightings from
// parentsGcsePage.assessed.parts (from /qualifications), each part's short label and weighting always shown
// above it, lined up with the start of its own segment – small, muted, the percentage in medium weight; on a
// narrow card a label wraps within its segment's width. Individual project violet, Group project the logo
// green (the families mint is too pale to see against white), a thin gap between them. The labels are the
// text screen readers read; the bar is decorative. Nothing in it is interactive.
export default function ParentAssessmentBar({ className = "" }: { className?: string }) {
  const { parts } = parentsGcsePage.assessed;
  return (
    <div className={className}>
      <ul className="flex list-none gap-1 p-0">
        {parts.map((part) => (
          <li key={part.title} style={{ flexBasis: `${part.weighting}%` }} className="min-w-0 text-[12.5px] leading-[1.35] text-ink/70">
            {part.label} <span className="whitespace-nowrap font-medium text-ink">{part.weighting}%</span>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-2 flex h-2.5 gap-1">
        {parts.map((part, i) => (
          <span
            key={part.title}
            style={{ flexBasis: `${part.weighting}%` }}
            className={`h-full rounded-full ${i === 0 ? "bg-accent" : "bg-logo-dots"}`}
          />
        ))}
      </div>
    </div>
  );
}
