import type { ReactNode } from "react";
import type { Metadata } from "next";

// The parent-facing side (draft): not indexed for now, like the partner pages, and kept out of
// the sitemap. The header switches to the parent navigation on every /parents route (Navbar).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ParentsLayout({ children }: { children: ReactNode }) {
  return children;
}
