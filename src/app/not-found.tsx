import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import { NOT_FOUND_META } from "@/content/page-meta";
import { sharingTags } from "@/lib/page-metadata";

// The site's 404, inside the usual header and footer. Next.js adds noindex itself.
export const metadata: Metadata = {
  ...NOT_FOUND_META,
  ...sharingTags(NOT_FOUND_META),
};

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Qualifications", href: "/qualifications" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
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
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white px-5 py-4 text-[16px] text-ink transition-colors hover:border-ink/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 motion-reduce:transition-none"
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
