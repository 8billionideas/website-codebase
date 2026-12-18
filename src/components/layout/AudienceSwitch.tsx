import Link from "next/link";
import { audienceSwitch, type SiteSection } from "@/content/nav";

// "For schools | For families | ROAR": three pills on the ink bar across the top of every page (Navbar),
// in a nav named "Site sections"; the selected one has aria-current="page". For schools and For families
// are solid accent with on-accent text when selected (green with ink on the schools side, violet with
// white on the parent side). Unselected, on the schools side (and /roar) For schools/For families is an
// outline in the accent's on-dark colour with white text, tinted on hover; on the parent side "For
// schools" follows the switch tokens of the Families palette (globals.css). ROAR is always a white
// outline with white text, tinted white on hover, and solid white with ink text (navy, the schools
// theme on /roar) when selected.
export default function AudienceSwitch({ section }: { section: SiteSection }) {
  const parents = section === "families";
  const sides = [
    { ...audienceSwitch.schools, key: "schools" },
    { ...audienceSwitch.parents, key: "families" },
    { ...audienceSwitch.roar, key: "roar" },
  ];
  return (
    <nav aria-label={audienceSwitch.label}>
      <ul className="m-0 flex list-none items-center gap-1.5 p-0 text-[12px] leading-none sm:gap-2 sm:text-[13px]">
        {sides.map((side) => {
          const active = side.key === section;
          const roar = side.key === "roar";
          return (
            <li key={side.key}>
              <Link
                href={side.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-7 items-center rounded-full border px-3 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:px-3.5 ${
                  roar
                    ? active
                      ? "border-white bg-white font-medium text-ink"
                      : "border-white text-white hover:bg-white/15"
                    : active
                      ? "border-accent bg-accent font-medium text-on-accent"
                      : parents
                        ? "border-switch text-switch hover:bg-switch-hover hover:text-on-switch-hover"
                        : "border-accent-on-dark text-white hover:bg-accent/20"
                }`}
              >
                {side.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
