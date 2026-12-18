import {
  Award,
  Globe,
  GraduationCap,
  House,
  Lightbulb,
  MessageCircle,
  Monitor,
  School,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Award,
  Globe,
  GraduationCap,
  House,
  Lightbulb,
  MessageCircle,
  Monitor,
  School,
  Sparkles,
};

export interface ParentCard {
  icon: string;
  title: string;
  text: string;
}

// A row of white cards (the site's card style: a light border, rounded corners and an accent outline on
// hover; compact padding), each with a small icon, a title and a line of text. Four or three across from 1024px
// (or two – a 2×2 grid, as on /families), two from 768px, one below.
export default function ParentCards({ cards, columns = 4 }: { cards: ParentCard[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul
      className={`grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 ${
        columns === 4 ? "lg:grid-cols-4" : columns === 3 ? "lg:grid-cols-3" : ""
      }`}
    >
      {cards.map((card) => {
        const Icon = ICONS[card.icon] ?? Lightbulb;
        return (
          <li
            key={card.title}
            className="rounded-xl border border-ink/10 bg-white p-5 transition-colors duration-200 hover:border-accent md:p-6"
          >
            <Icon className="h-6 w-6 text-ink" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-3 text-[19px] font-normal leading-[1.3] text-ink">{card.title}</h3>
            <p className="mt-1.5 text-[15px] leading-[1.55] text-ink/70">{card.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
