import type { CSSProperties } from "react";

export interface ParentTextListItem {
  name: string;
  text: string;
  tag?: string;
}

// A compact, text-only list in two columns from 768px (filled down the first column, then the second)
// and one column below, with thin dividers between rows: each item a name with one line beneath, and
// an optional small tag (e.g. "Coming soon"). The eight learning areas and the project themes.
export default function ParentTextList({ items }: { items: ParentTextListItem[] }) {
  const rows = { "--rows": Math.ceil(items.length / 2) } as CSSProperties;
  return (
    <ul
      style={rows}
      className="grid list-none grid-cols-1 border-b border-ink/10 p-0 md:grid-flow-col md:grid-cols-2 md:grid-rows-[repeat(var(--rows),auto)] md:gap-x-12"
    >
      {items.map((item) => (
        <li key={item.name} className="border-t border-ink/10 py-4 md:py-5">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[17px] font-medium leading-[1.35] text-ink">{item.name}</span>
            {item.tag && (
              <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[12px] leading-[1.5] text-accent-strong">
                {item.tag}
              </span>
            )}
          </p>
          <p className="mt-1 text-[15px] leading-[1.55] text-ink/70">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
