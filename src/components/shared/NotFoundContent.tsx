import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";

// The 404's message and links, inside the usual header and footer: src/app/not-found.tsx (schools) and
// src/app/families/not-found.tsx (families, in its own colours through the accent tokens).
export default function NotFoundContent({ links }: { links: { label: string; href: string }[] }) {
  return (
    <section className="bg-paper py-section">
      <Container>
        <p className="text-[12px] uppercase tracking-[0.25em] text-accent-deep">PAGE NOT FOUND</p>
        <h1 className="mt-eyebrow max-w-[760px] text-balance text-[36px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
          Sorry, we can&apos;t find <em className="text-accent-deep">that page</em>
        </h1>
        <p className="mt-lead max-w-[640px] text-[18px] leading-[1.6] text-ink/75">
          It may have moved, or the address might not be quite right. Here are some good places to start instead.
        </p>
        <nav aria-label="Helpful pages" className="mt-content">
          <ul className="grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white px-5 py-4 text-[16px] text-ink transition-colors hover:border-ink/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  {label}
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-accent-deep transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
