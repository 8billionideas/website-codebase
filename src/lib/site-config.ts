import { KITS } from "@/lib/resources";

// The one switch for every HubSpot form on the site (HubSpot was downgraded, December 2026).
// false: the enquiry forms (contact, demo, quote, ROAR, Money Masters) show the "Let's talk" email
// block, and the free kits are requested by email. true: every form comes back as it was.
export const FORMS_ENABLED: boolean = false;

// Who gets the enquiries (Request a demo, Contact us and the other enquiry forms). The names and
// addresses are shown on /contact.
export const ENQUIRY_CONTACTS = [
  { name: "James Shave", email: "james@8billionideas.com" },
  { name: "Cam Harris", email: "cam@8billionideas.com" },
];
export const ENQUIRY_EMAILS = ENQUIRY_CONTACTS.map((contact) => contact.email);

// Who gets the free kit requests (Future Jobs Kit 2.0, My First Job Kit, First CV Workshop).
export const KIT_EMAILS = ["cam@8billionideas.com"];
export const KIT_REQUEST_BODY = "Name: \nSchool: \nRole: \nCountry: ";

export const EMAIL_SUBJECTS = {
  demo: "Demo request – 8billionideas website",
  contact: "Website enquiry – 8billionideas",
  quote: "Quote request – 8billionideas website",
  roar: "ROAR sign-up – 8billionideas website",
  moneyMasters: "Money Masters request – 8billionideas website",
};

// A mailto: link with a subject and, optionally, a body (its line breaks are sent as CRLF).
export function mailtoLink(emails: readonly string[], subject: string, body?: string) {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`);
  return `mailto:${emails.join(",")}?${query.join("&")}`;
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
