import Link from "next/link";
import { audienceSwitch } from "@/content/nav";

// "For schools | For parents": two green pills on the ink bar across the top of every page (Navbar).
// The current side (any /parents route is Parents) is solid accent green with ink text; the other is a
// green outline with white text, tinted green on hover.
export default function AudienceSwitch({ parents }: { parents: boolean }) {
  const sides = [
    { ...audienceSwitch.schools, active: !parents },
    { ...audienceSwitch.parents, active: parents },
  ];
  return (
    <div role="group" aria-label={audienceSwitch.label} className="flex items-center gap-2 text-[13px] leading-none">
      {sides.map((side) => (
        <Link
          key={side.href}
          href={side.href}
          aria-current={side.active ? "true" : undefined}
          className={`flex h-7 items-center rounded-full border border-accent px-3.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${
            side.active ? "bg-accent font-medium text-ink" : "text-white hover:bg-accent/20"
          }`}
        >
          {side.label}
        </Link>
      ))}
    </div>
  );
}
