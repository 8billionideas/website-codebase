import { NextResponse, type NextRequest } from "next/server";

// Makes page addresses ignore capital letters and a trailing slash: /PRICING, /Pricing/ and /pricing/ all
// go to /pricing in one permanent redirect (query strings carry over). It replaces Next.js's own
// trailing-slash redirect (skipTrailingSlashRedirect in next.config.ts), which would add a second one.
// The redirects in next.config.ts run first, so old addresses go straight to their new page.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Repeated slashes are collapsed too, so the new address can never start "//" (another website).
  const clean = pathname.toLowerCase().replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1");
  if (clean === pathname) return NextResponse.next();

  const url = new URL(request.url);
  url.pathname = clean;
  return NextResponse.redirect(url, 308);
}

// Pages only: not Next.js's or Vercel's own addresses, nor files (anything with a dot), whose names can
// have capitals.
export const config = {
  matcher: "/((?!_next/|_vercel/|.*\\.).*)",
};
