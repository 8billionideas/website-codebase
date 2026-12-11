// The parent-facing side (/parents): which programme each region gets, the regions' countries on the
// map, and the copy for /parents, /parents/online-academy and /parents/camps. This is the one place to
// change the region → programme mapping.
//
// Countries are ISO 3166-1 numeric codes, as in world-atlas (node_modules/world-atlas). A few
// territories have no code there, so they're matched by name (countryNames). Any country not listed
// in a region belongs to "Rest of the world". Antarctica isn't drawn.

export type ProgrammeId = "mva" | "gec";

export const programmes: Record<ProgrammeId, { name: string; onlineAcademyHref: string }> = {
  mva: { name: "Minerva Virtual Academy", onlineAcademyHref: "/parents/online-academy" },
  gec: { name: "GEC Academy", onlineAcademyHref: "/parents/online-academy" },
};

export type RegionId = "uae" | "uk" | "europe" | "north-america" | "anz" | "china" | "rest-of-world";

export interface ParentRegion {
  id: RegionId;
  label: string;
  programme: ProgrammeId;
  countries: string[];
  countryNames?: string[];
  // Where the map's tooltip sits when the region has keyboard focus: [longitude, latitude].
  anchor: [number, number];
}

// In the order of the "Where are you based?" dropdown.
export const parentRegions: ParentRegion[] = [
  { id: "uae", label: "UAE", programme: "mva", countries: ["784"], anchor: [55.27, 25.2] },
  { id: "uk", label: "UK", programme: "mva", countries: ["826"], anchor: [-2, 54] },
  {
    id: "europe",
    label: "Europe",
    programme: "mva",
    // EU and EEA countries, Switzerland, the Western Balkans, Ukraine, Belarus and Moldova (Ireland is
    // here; the UK has its own region; Russia and Turkey are in "Rest of the world").
    countries: [
      "008", "040", "056", "070", "100", "112", "191", "196", "203", "208", "233", "246", "250", "276",
      "300", "348", "352", "372", "380", "428", "440", "442", "498", "499", "528", "578", "616", "620",
      "642", "688", "703", "705", "724", "752", "756", "804", "807",
    ],
    countryNames: ["Kosovo", "N. Cyprus"],
    anchor: [14, 50],
  },
  // The United States and Canada.
  { id: "north-america", label: "North America", programme: "mva", countries: ["840", "124"], anchor: [-100, 45] },
  { id: "anz", label: "Australia & New Zealand", programme: "mva", countries: ["036", "554"], anchor: [134, -25] },
  { id: "rest-of-world", label: "Rest of the world", programme: "mva", countries: [], anchor: [20, 5] },
  { id: "china", label: "China", programme: "gec", countries: ["156"], anchor: [104, 35] },
];

export const REST_OF_WORLD: RegionId = "rest-of-world";

// localStorage key for the parent's choice (src/lib/parent-region.ts).
export const PARENT_REGION_STORAGE_KEY = "8bi-parent-region";

export const regionById = (id: string | null | undefined) => parentRegions.find((region) => region.id === id) ?? null;

// The label shown on the map beside the UAE (too small to see at world scale).
export const mapCityLabel = { label: "Dubai", coordinates: [55.27, 25.2] as [number, number], region: "uae" as RegionId };

export const parentsHero = {
  eyebrow: "FOR PARENTS",
  // Rendered as "Skills for life," + italic accent-green "wherever you are".
  headingStart: "Skills for life,",
  headingEnd: "wherever you are",
  lead: "Tell us where you’re based and we’ll show you the programmes available for your child.",
};

export const regionChooser = {
  label: "Where are you based?",
  placeholder: "Choose your location",
  mapLabel: "World map: choose where you’re based",
  // "You’re in: UAE"
  confirmation: "You’re in:",
  onlineAcademyCta: "See the Online Academy",
  campsLink: "Camps",
  changeLocation: "Change location",
};

export const campsComingSoon = {
  eyebrow: "CAMPS",
  heading: "Camps are coming soon",
  // "get in touch" links to /contact.
  textBefore: "We’re putting the finishing touches to our camps. Check back soon, or ",
  linkText: "get in touch",
  textAfter: " to find out more.",
};
