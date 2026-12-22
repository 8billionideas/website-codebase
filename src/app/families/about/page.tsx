import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

// /families/about: the About us page (the same content as /about) inside the parent header and nav, without
// the mission band (it's under the /families hero), with the trust and "work with us" sections written for
// parents and no testimonials (AboutContent's families option).
// Not indexed; the canonical is /about.
export const metadata: Metadata = {
  title: "About Us | 8billionideas",
  description:
    "Our mission is to give every student on the planet the skills and belief to change the world.",
  alternates: { canonical: "/about" },
  robots: { index: false, follow: false },
};

export default function ParentsAboutPage() {
  return <AboutContent showMission={false} families />;
}
