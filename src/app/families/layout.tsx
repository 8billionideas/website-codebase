import type { ReactNode } from "react";

// The parent-facing side. /families, /families/international-gcse, /families/online-academy and
// /families/contact are indexable, each with its own title, description and canonical, and are in the
// sitemap; /families/about (until its copy is confirmed) and the hidden /families/camps set noindex themselves.
// The header switches to the parent navigation on every /families route (Navbar).
// data-theme="parents" turns the accent violet on the whole page while a /families route is shown
// (the "Parent colour" block in globals.css); "contents" keeps it out of the layout.

export default function ParentsLayout({ children }: { children: ReactNode }) {
  return (
    <div data-theme="parents" className="contents">
      {children}
    </div>
  );
}
