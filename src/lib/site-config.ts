import { KITS } from "@/lib/resources";

// The one switch for every HubSpot form on the site (HubSpot was downgraded, December 2026).
// false: the enquiry forms show the "Let's talk" contact block, "Request a demo" buttons go to it on
// /contact, and the free kits are requested by email. true: every form comes back as it was.
export const FORMS_ENABLED: boolean = false;

export interface EmailContact {
  name: string;
  email: string;
}

const JAMES: EmailContact = { name: "James Shave", email: "james@8billionideas.com" };
const CAM: EmailContact = { name: "Cam Harris", email: "cam@8billionideas.com" };

// Who gets the enquiries (demo, contact, quote and the other enquiry forms); also on the quote PDF.
export const ENQUIRY_CONTACTS: EmailContact[] = [JAMES, CAM];
// Who gets the free kit requests (Future Jobs Kit 2.0, My First Job Kit, First CV Workshop).
export const KIT_CONTACTS: EmailContact[] = [CAM];

// Each enquiry's email subject, and its name in the GA events (as its form sent it).
export const ENQUIRIES = {
  contact: { subject: "Website enquiry – 8billionideas", formName: "contact" },
  demo: { subject: "Demo request – 8billionideas website", formName: "demo_request" },
  quote: { subject: "Quote request – 8billionideas website", formName: "quote_request" },
  roar: { subject: "ROAR sign-up – 8billionideas website", formName: "roar_sign_up" },
  "money-masters": { subject: "Money Masters request – 8billionideas website", formName: "money_masters_request" },
} as const;
export type EnquiryTopic = keyof typeof ENQUIRIES;

// The contact card on /contact, with the subject for the topic (read by ContactCard).
export const contactHref = (topic: EnquiryTopic) => `/contact?topic=${topic}#contact`;

// Web compose screens, so nothing depends on the computer having an email app. body is optional.
export function gmailComposeUrl(contacts: EmailContact[], subject: string, body?: string) {
  const to = contacts.map((contact) => contact.email).join(",");
  return `https://mail.google.com/mail/?view=cm&to=${to}&su=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
}
export function outlookComposeUrl(contacts: EmailContact[], subject: string, body?: string) {
  const to = contacts.map((contact) => contact.email).join(";");
  return `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
}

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

// The footer's Partnerships column: one line per partner page (e.g. MVA or OxfordAQA later).
// Shown only with an href; site paths open in the same tab, full URLs in a new one.
export const footerPartners: { label: string; href: string | null }[] = [
  { label: "Money Masters (with Zoud)", href: "/money-masters" },
  { label: "Minerva Virtual Academy", href: "/minerva" },
  { label: "ROAR with Lions Clubs", href: "/roar" },
  { label: "GEC Academy", href: "/gec-academy" },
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
