import Link from "next/link";
import { audienceSwitch } from "@/content/nav";

// "For schools | For families": two pills on the ink bar across the top of every page (Navbar).
// The current side (any /families route is Families) is solid accent with on-accent text (green with ink
// on the schools side, violet with white on the parent side). On the schools side the other is an
// outline in the accent's on-dark colour with white text, tinted on hover; on the parent side "For
// schools" follows the switch tokens of the Families palette (globals.css): a white outline with white
// text, tinted white on hover.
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
          className={`flex h-7 items-center rounded-full border px-3.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${
            side.active
              ? "border-accent bg-accent font-medium text-on-accent"
              : parents
                ? "border-switch text-switch hover:bg-switch-hover hover:text-on-switch-hover"
                : "border-accent-on-dark text-white hover:bg-accent/20"
          }`}
        >
          {side.label}
        </Link>
      ))}
    </div>
  );
}
