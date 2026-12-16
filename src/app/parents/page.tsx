import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import HubHero from "@/components/parents/HubHero";
import { parentsHub } from "@/content/parents";

export const metadata: Metadata = {
  title: parentsHub.metaTitle,
  description: parentsHub.lead,
  robots: { index: false, follow: false },
};

// The careers card look (src/components/careers/RoleCard.tsx): hover and keyboard focus give a 2px
// accent border and a slight lift (skipped with reduced motion). The whole card is the link: the
// title's link has an ::after that covers the card.
const CARD = [
  "group relative flex flex-col rounded-xl border border-ink/10 bg-white p-8 md:p-10",
  "transition-[transform,box-shadow,border-color] duration-150 ease-out motion-reduce:transition-none",
  "hover:border-accent hover:shadow-[inset_0_0_0_1px_var(--color-accent),0_10px_28px_rgba(22,33,61,0.10)] motion-safe:hover:-translate-y-0.5",
  "has-[:focus-visible]:border-accent has-[:focus-visible]:shadow-[inset_0_0_0_1px_var(--color-accent),0_10px_28px_rgba(22,33,61,0.10)] motion-safe:has-[:focus-visible]:-translate-y-0.5",
  "has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-accent/40 has-[:focus-visible]:ring-offset-2",
].join(" ");

// /parents: the "home learning" hub – the hero, then "What are you looking for?" with two equal
// choices, the International GCSE and the Online Academy.
export default function ParentsPage() {
  return (
    <div className="bg-paper">
      <HubHero />
      <section className="pb-section">
        <Container>
          <h2 className="text-center text-balance text-[32px] font-light leading-[1.15] tracking-[-0.01em] text-ink md:text-[44px]">
            {parentsHub.choicesHeading}
          </h2>
          <ul className="mx-auto mt-content grid max-w-[1040px] list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
            {parentsHub.choices.map((choice) => (
              <li key={choice.id} className={CARD}>
                <h3 className="text-balance text-[28px] font-light leading-[1.2] text-ink md:text-[32px]">
                  <Link
                    href={choice.href}
                    className="after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none"
                  >
                    {choice.title}
                  </Link>
                </h3>
                <p className="mt-4 text-[17px] leading-[1.6] text-ink/75">{choice.text}</p>
                <p className="mt-auto pt-8" aria-hidden="true">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/[0.12] text-ink transition-colors duration-150 group-hover:bg-accent motion-reduce:transition-none">
                    <ArrowRight
                      className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      strokeWidth={1.5}
                    />
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
