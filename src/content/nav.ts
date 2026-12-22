export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  // Plain link when set; omit in favor of `items` for a dropdown.
  href?: string;
  // Dropdown sub-links when set; the parent label itself is not a link.
  items?: NavLink[];
  // Explicit active-state paths for a dropdown, decoupled from `items`.
  activeOn?: string[];
  // Active only on `href` itself, not the pages under it (the families "Home" link).
  exact?: boolean;
}

export const navItems: NavItem[] = [
  { label: "Our Curriculum", href: "/curriculum" },
  { label: "Qualifications", href: "/qualifications" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "About",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Resources", href: "/resources" },
      { label: "Careers", href: "/careers" },
      { label: "Contact us", href: "/contact" },
    ],
    activeOn: ["/about", "/resources", "/careers", "/contact"],
  },
];

// The header on /families and every page under it (the logo links to /families there, and "Enquire now"
// opens the parent enquiry pop-up). Camps is hidden while SHOW_PARENT_CAMPS (src/content/camps.ts) is
// false.
export const parentNavItems: NavItem[] = [
  { label: "Home", href: "/families", exact: true },
  { label: "International GCSE", href: "/families/international-gcse" },
  { label: "Online Academy", href: "/families/online-academy" },
  { label: "About us", href: "/families/about" },
  { label: "Contact us", href: "/families/contact" },
];

// The footer's link columns on /families and every route under it (voice review, December 2026): families
// pages and a way back to the schools side; no Pricing, schools pages, resources, careers or Log in.
export const parentFooterColumns = [
  {
    heading: "Explore",
    links: [
      { label: "Families home", href: "/families" },
      { label: "International GCSE", href: "/families/international-gcse" },
      { label: "Online Academy", href: "/families/online-academy" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/families/about" },
      { label: "Contact us", href: "/families/contact" },
      { label: "For schools", href: "/" },
    ],
  },
];

// The "For schools | For families" switch in the header.
export const audienceSwitch = {
  label: "Site sections",
  schools: { label: "For schools", href: "/" },
  parents: { label: "For families", href: "/families" },
};

export const isParentsPath = (pathname: string) => pathname === "/families" || pathname.startsWith("/families/");
