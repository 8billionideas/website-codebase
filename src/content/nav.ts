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

// The header on /parents and every page under it (the logo links to /parents there, and "Enquire now"
// opens the parent enquiry pop-up). Camps is hidden while SHOW_PARENT_CAMPS (src/content/camps.ts) is
// false.
export const parentNavItems: NavItem[] = [
  { label: "International GCSE", href: "/parents/international-gcse" },
  { label: "Online Academy", href: "/parents/online-academy" },
  { label: "About us", href: "/parents/about" },
  { label: "Contact us", href: "/parents/contact" },
];

// The "For schools | For parents" switch in the header.
export const audienceSwitch = {
  label: "Choose a site",
  schools: { label: "For schools", href: "/" },
  parents: { label: "For parents", href: "/parents" },
};

export const isParentsPath = (pathname: string) => pathname === "/parents" || pathname.startsWith("/parents/");
