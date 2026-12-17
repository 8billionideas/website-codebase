import type { ReactNode } from "react";

// The parent-facing side. /parents, /parents/international-gcse, /parents/online-academy and
// /parents/contact are indexable, each with its own title, description and canonical, and are in the
// sitemap; /parents/about (canonical /about) and the hidden /parents/camps set noindex themselves.
// The header switches to the parent navigation on every /parents route (Navbar).
// data-theme="parents" turns the accent violet on the whole page while a /parents route is shown
// (the "Parent colour" block in globals.css); "contents" keeps it out of the layout.

export default function ParentsLayout({ children }: { children: ReactNode }) {
  return (
    <div data-theme="parents" className="contents">
      {children}
    </div>
  );
}
