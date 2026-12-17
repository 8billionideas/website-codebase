import CampImageSlot from "@/components/camps/CampImageSlot";
import type { CampTheme } from "@/content/camps";

// The camp theme cards on /families/camps: image slot, title, age tag and summary. Not clickable (no
// pop-out, no hover lift or outline; Cam, December 2026). The Little Architects pop-out content is kept,
// unused, in src/content/camps.ts (littleArchitectsDetails).
export default function CampThemes({ themes }: { themes: CampTheme[] }) {
  return (
    <ul className="mt-content grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 xl:grid-cols-4">
      {themes.map((theme) => (
        <li key={theme.id} className="flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white">
          <CampImageSlot
            image={theme.image}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="aspect-[4/3]"
          />
          <div className="flex flex-1 flex-col p-6 md:p-7">
            <h3 className="text-balance text-[22px] font-light leading-[1.2] text-ink md:text-[24px]">{theme.title}</h3>
            <p className="mt-3 inline-block self-start rounded-full border border-ink/15 px-3 py-1 text-[13px] leading-[1.4] text-ink/75">
              {theme.ageTag}
            </p>
            <p className="mt-4 text-[16px] leading-[1.6] text-ink/75">{theme.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
