import Link from "next/link";
import { audienceSwitch } from "@/content/nav";

// "For schools | For families": two plain text links on the ink bar across the top of every page (Navbar),
// in a nav named "Site sections", 24px apart; the current side (any /families route is Families) has
// aria-current="page". No pills (Cam, December 2026): the current side is white with a 2px line 6px
// below its text in the on-dark accent (green on the schools side, the light violet on the parent side,
// as the full violet is too dark on plum); the other side is muted white with no line, turning full white
// with a faint white line on hover (150ms). Each link fills the bar's 40px height, so the tap target is
// the whole bar height, not just the text; the keyboard focus ring (white, offset from the text) is drawn
// round the text so it isn't clipped by the bar.
export default function AudienceSwitch({ parents }: { parents: boolean }) {
  const sides = [
    { ...audienceSwitch.schools, active: !parents },
    { ...audienceSwitch.parents, active: parents },
  ];
  return (
    <nav aria-label={audienceSwitch.label}>
      <ul className="m-0 flex list-none items-center gap-6 p-0 text-[14px] leading-none">
        {sides.map((side) => (
          <li key={side.href}>
            <Link
              href={side.href}
              aria-current={side.active ? "page" : undefined}
              className={`group flex h-10 items-center whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline-none motion-reduce:transition-none ${
                side.active ? "font-medium text-white" : "text-white/70 hover:text-white"
              }`}
            >
              <span
                className={`relative rounded-sm group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-ink after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:transition-colors after:duration-150 after:ease-out after:content-[''] motion-reduce:after:transition-none ${
                  side.active ? "after:bg-accent-on-dark" : "after:bg-transparent group-hover:after:bg-white/30"
                }`}
              >
                {side.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
