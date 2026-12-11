import Link from "next/link";
import { audienceSwitch } from "@/content/nav";

// "For schools | For parents": a compact segmented switch in the header. The current side (any
// /parents route is Parents) is ink with white text.
export default function AudienceSwitch({
  parents,
  onNavigate,
  className = "",
}: {
  parents: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const sides = [
    { ...audienceSwitch.schools, active: !parents },
    { ...audienceSwitch.parents, active: parents },
  ];
  return (
    <div
      role="group"
      aria-label={audienceSwitch.label}
      className={`inline-flex shrink-0 rounded-full border border-ink/15 bg-white p-0.5 text-[13px] leading-none ${className}`}
    >
      {sides.map((side) => (
        <Link
          key={side.href}
          href={side.href}
          onClick={onNavigate}
          aria-current={side.active ? "true" : undefined}
          className={`flex min-h-8 flex-1 items-center justify-center rounded-full px-3 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 ${
            side.active ? "bg-ink font-medium text-white" : "text-ink/70 hover:text-ink"
          }`}
        >
          {side.label}
        </Link>
      ))}
    </div>
  );
}
