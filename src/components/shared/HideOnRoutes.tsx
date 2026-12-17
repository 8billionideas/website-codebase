"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

// Lets a layout-level section opt out on specific pages (routes: exact paths; prefixes: a path and
// everything under it, e.g. "/families").
export default function HideOnRoutes({
  routes,
  prefixes = [],
  children,
}: {
  routes: string[];
  prefixes?: string[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const hidden =
    routes.includes(pathname) || prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  return hidden ? null : <>{children}</>;
}
