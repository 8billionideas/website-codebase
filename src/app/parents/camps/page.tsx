import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { campsComingSoon } from "@/content/parents";

export const metadata: Metadata = {
  title: "Camps | 8billionideas",
  robots: { index: false, follow: false },
};

export default function CampsPage() {
  return (
    <section className="bg-paper py-section">
      <Container>
        <p className="text-[12px] uppercase tracking-[0.25em] text-accent">{campsComingSoon.eyebrow}</p>
        <h1 className="mt-eyebrow text-balance text-[40px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
          {campsComingSoon.heading}
        </h1>
        <p className="mt-lead max-w-[640px] text-[18px] leading-[1.6] text-ink/75">
          {campsComingSoon.textBefore}
          <Link
            href="/contact"
            className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-brand"
          >
            {campsComingSoon.linkText}
          </Link>
          {campsComingSoon.textAfter}
        </p>
      </Container>
    </section>
  );
}
