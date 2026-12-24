import { KITS } from "@/lib/resources";

// The one switch for every HubSpot form on the site (HubSpot was downgraded, December 2026).
// false: the enquiry forms show the "Let's talk" contact block, "Request a demo" buttons go to it on
// /contact, and the free kits are requested by email. true: every form comes back as it was.
export const FORMS_ENABLED: boolean = false;

// The families enquiry form (the "Enquire now" pop-up and the form on /families/contact), which also
// posts to HubSpot. false: every families enquiry button links to /families/contact, which shows
// FAMILIES_EMAIL to copy, and the form is never loaded. true: the pop-up and the form come back.
export const FAMILIES_ENQUIRY_FORM_ENABLED: boolean = false;
export const FAMILIES_CONTACT_HREF = "/families/contact";
// Who families email.
export const FAMILIES_EMAIL = "onlineacademy@8billionideas.com";

// The unfinished placeholder pages: /courses, /critical-curriculum, /delivery-support and /find-out-more.
// false: they return the site's 404 and stay out of the sitemap.
export const SHOW_UNFINISHED_PAGES: boolean = false;

export interface EmailContact {
  name: string;
  email: string;
  // Shown on /contact, e.g. "/images/contact/james-shave.webp" (square). null shows the initials.
  photo: string | null;
}

const JAMES: EmailContact = { name: "James Shave", email: "james@8billionideas.com", photo: null };
const CAM: EmailContact = { name: "Cam Harris", email: "cam@8billionideas.com", photo: null };

// Who gets the enquiries (demo, contact, quote and the other enquiry forms); also on the quote PDF.
export const ENQUIRY_CONTACTS: EmailContact[] = [JAMES, CAM];
// Who gets the free kit requests (Future Jobs Kit 2.0, My First Job Kit, First CV Workshop).
export const KIT_CONTACTS: EmailContact[] = [CAM];

// Each enquiry's name in the GA events (as its form sent it).
export const ENQUIRY_FORM_NAMES = {
  contact: "contact",
  demo: "demo_request",
  quote: "quote_request",
  roar: "roar_sign_up",
  "money-masters": "money_masters_request",
} as const;
export type EnquiryTopic = keyof typeof ENQUIRY_FORM_NAMES;

// The contact card on /contact, with the topic for its GA events (read by EmailCard).
export const contactHref = (topic: EnquiryTopic) => `/contact?topic=${topic}#contact`;

// Site-wide contact details and links (used by the footer). null hides an item.

export interface SiteLink {
  label: string;
  url: string | null;
}

export type SocialNetwork = "LinkedIn" | "Instagram" | "YouTube" | "Spotify";

function kitUrl(slug: string): string {
  const kit = KITS.find((k) => k.slug === slug);
  if (!kit) throw new Error(`No kit found in src/lib/resources.ts with slug "${slug}"`);
  return kit.url;
}

// The live site's canonical address: www, as on the current site (the bare domain redirects to
// it). Used for metadataBase, canonical URLs, the sitemap and robots.txt. NEXT_PUBLIC_SITE_URL
// overrides it.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.8billionideas.com";

// TODO: Add when the CityFibre landing page is built.
export const SHOW_CITYFIBRE_LINK = false;
export const CITYFIBRE_URL: string | null = null;

// The footer's Partnerships column: one line per partner page. Shown only with an href; site paths
// open in the same tab, full URLs in a new one. /minerva and /gec-academy aren't linked from anywhere
// (the pages stay online, noindex and out of the sitemap).
export const footerPartners: { label: string; href: string | null }[] = [
  { label: "Money Masters (with Zoud)", href: "/money-masters" },
  { label: "ROAR with Lions Clubs", href: "/roar" },
  { label: "CityFibre", href: SHOW_CITYFIBRE_LINK ? CITYFIBRE_URL : null },
];

export const siteConfig = {
  email: "hello@8billionideas.com",
  phone: null as string | null,

  social: [
    { network: "LinkedIn", url: "https://www.linkedin.com/company/8billionideas/posts/?feedView=all" },
    { network: "Instagram", url: "https://www.instagram.com/8billionideas2.0/" },
    { network: "YouTube", url: "https://www.youtube.com/channel/UCBsKeJdYtWy5aHDToETzBiw" },
    { network: "Spotify", url: "https://open.spotify.com/episode/5DcalamYyjPrgUG5inqxlI" },
  ] as { network: SocialNetwork; url: string }[],

  // Only links with a url are shown.
  legal: [
    // KitDownload, CvWorkshopForm, RoarSignUpForm and MoneyMastersRequest look this up by label.
    { label: "Privacy Policy", url: "/privacy-policy" },
    { label: "Cookie Policy", url: null },
    { label: "Safeguarding", url: null },
    { label: "Terms of Use", url: null },
  ] as SiteLink[],

  // Kit URLs come from src/lib/resources.ts so they're only defined once.
  // inFooter: false keeps a link on file without showing it in the footer.
  externalKits: [
    { label: "Future Jobs Kit 2.0", url: kitUrl("future-jobs-kit"), inFooter: true },
    { label: "My First Job Kit", url: kitUrl("my-first-job-kit"), inFooter: true },
    { label: "Weekly Whiteboard", url: "https://page.8billionideas.com/weekly-whiteboard", inFooter: false },
  ] as { label: string; url: string; inFooter: boolean }[],
};
