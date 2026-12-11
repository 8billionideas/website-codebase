// The parent-facing side (/parents): which programme each region gets, the regions' countries on the
// map, and the copy for /parents, /parents/online-academy and /parents/camps. This is the one place to
// change the region → programme mapping.
//
// Countries are ISO 3166-1 numeric codes, as in world-atlas (node_modules/world-atlas, Natural Earth
// 1:110m). A few territories have no code there, so they're matched by name (countryNames). Countries
// in no region (Russia, Central, South, South-East and East Asia apart from China, the Caucasus,
// Greenland, the Pacific islands) are drawn in light grey and can't be chosen on the map; families
// there choose "Other country" in the dropdown. Antarctica isn't drawn.
//
// Known limit of the 1:110m map: France's shape includes French Guiana, so it lights up with Europe.

export type ProgrammeId = "mva" | "gec";

export const programmes: Record<ProgrammeId, { name: string; onlineAcademyHref: string }> = {
  mva: { name: "Minerva Virtual Academy", onlineAcademyHref: "/parents/online-academy" },
  gec: { name: "GEC Academy", onlineAcademyHref: "/parents/online-academy" },
};

export type RegionId =
  | "africa"
  | "middle-east"
  | "europe"
  | "uk"
  | "china"
  | "australia"
  | "new-zealand"
  | "north-america"
  | "central-america"
  | "south-america"
  | "other";

export interface ParentRegion {
  id: RegionId;
  label: string;
  programme: ProgrammeId;
  // On the map (false only for "Other country", which is in the dropdown only).
  onMap: boolean;
  countries: string[];
  countryNames?: string[];
  // Where the map's tooltip sits when the region has keyboard focus: [longitude, latitude].
  anchor: [number, number];
}

// In the order of the "Where are you based?" dropdown.
export const parentRegions: ParentRegion[] = [
  {
    id: "africa",
    label: "Africa",
    programme: "mva",
    onMap: true,
    // Every African country, Egypt included.
    countries: [
      "012", "024", "204", "072", "854", "108", "120", "140", "148", "178", "384", "180", "262", "818",
      "226", "232", "748", "231", "266", "270", "288", "324", "624", "404", "426", "430", "434", "450",
      "454", "466", "478", "504", "508", "516", "562", "566", "646", "728", "686", "694", "706", "710",
      "729", "834", "768", "788", "800", "732", "894", "716",
    ],
    countryNames: ["Somaliland"],
    anchor: [20, 5],
  },
  {
    id: "middle-east",
    label: "Middle East",
    programme: "mva",
    onMap: true,
    // The UAE, Saudi Arabia, Oman, Yemen, Qatar, Kuwait, Iraq, Iran, Jordan, Israel, Palestine,
    // Lebanon, Syria and Turkey (Egypt is in Africa; Bahrain is too small for this map).
    countries: ["784", "682", "512", "887", "634", "414", "368", "364", "400", "376", "275", "422", "760", "792"],
    anchor: [45, 27],
  },
  {
    id: "europe",
    label: "Europe",
    programme: "mva",
    onMap: true,
    // EU and EEA countries, Switzerland, the Western Balkans, Ukraine, Belarus and Moldova (Ireland is
    // here; the UK has its own region; Russia isn't in a region).
    countries: [
      "008", "040", "056", "070", "100", "112", "191", "196", "203", "208", "233", "246", "250", "276",
      "300", "348", "352", "372", "380", "428", "440", "442", "498", "499", "528", "578", "616", "620",
      "642", "688", "703", "705", "724", "752", "756", "804", "807",
    ],
    countryNames: ["Kosovo", "N. Cyprus"],
    anchor: [14, 50],
  },
  { id: "uk", label: "UK", programme: "mva", onMap: true, countries: ["826"], anchor: [-2, 54] },
  { id: "china", label: "China", programme: "gec", onMap: true, countries: ["156"], anchor: [104, 35] },
  { id: "australia", label: "Australia", programme: "mva", onMap: true, countries: ["036"], anchor: [134, -25] },
  { id: "new-zealand", label: "New Zealand", programme: "mva", onMap: true, countries: ["554"], anchor: [172, -41] },
  {
    id: "north-america",
    label: "North America",
    programme: "mva",
    onMap: true,
    // The United States, Canada and Mexico.
    countries: ["840", "124", "484"],
    anchor: [-100, 45],
  },
  {
    id: "central-america",
    label: "Central America",
    programme: "mva",
    onMap: true,
    // Belize, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica, Panama, and the Caribbean
    // (Cuba, Haiti, the Dominican Republic, Jamaica, the Bahamas, Puerto Rico, Trinidad and Tobago).
    countries: ["084", "320", "340", "222", "558", "188", "591", "192", "332", "214", "388", "044", "630", "780"],
    anchor: [-84, 15],
  },
  {
    id: "south-america",
    label: "South America",
    programme: "mva",
    onMap: true,
    // Argentina, Bolivia, Brazil, Chile, Colombia, Ecuador, Guyana, Paraguay, Peru, Suriname, Uruguay,
    // Venezuela and the Falkland Islands.
    countries: ["032", "068", "076", "152", "170", "218", "328", "600", "604", "740", "858", "862", "238"],
    anchor: [-60, -15],
  },
  { id: "other", label: "Other country", programme: "mva", onMap: false, countries: [], anchor: [0, 0] },
];

// Choices stored by the first version of /parents (December 2026), mapped to today's regions; any
// other unknown value (e.g. "anz", which is now two regions) counts as no choice, so the chooser shows.
export const legacyRegionIds: Record<string, RegionId> = {
  uae: "middle-east",
  uk: "uk",
  europe: "europe",
  "north-america": "north-america",
  china: "china",
  "rest-of-world": "other",
};

// localStorage key for the parent's choice (src/lib/parent-region.ts).
export const PARENT_REGION_STORAGE_KEY = "8bi-parent-region";

export const regionById = (id: string | null | undefined) => parentRegions.find((region) => region.id === id) ?? null;

// A stored value (current or legacy) as a region, or null.
export const regionFromStored = (value: string | null | undefined) =>
  regionById(value) ?? (value && Object.hasOwn(legacyRegionIds, value) ? regionById(legacyRegionIds[value]) : null);

// Map markers. Dubai is labelled (the UAE is only a few pixels wide); the UK and New Zealand get a
// larger invisible click target. hitRadius is in map units (the map is 960 wide).
export const mapMarkers: { region: RegionId; coordinates: [number, number]; label: string | null; hitRadius: number }[] = [
  { region: "middle-east", coordinates: [55.27, 25.2], label: "Dubai", hitRadius: 11 },
  { region: "uk", coordinates: [-2, 53.5], label: null, hitRadius: 9 },
  { region: "new-zealand", coordinates: [173, -41], label: null, hitRadius: 14 },
];

export const parentsHero = {
  eyebrow: "FOR PARENTS",
  // Rendered as "Skills for life," + italic accent-green "wherever you are".
  headingStart: "Skills for life,",
  headingEnd: "wherever you are",
  lead: "Tell us where you’re based and we’ll show you the programmes available for your child.",
};

// The hero at the top of /parents/online-academy, in the homepage hero's layout and photo.
export const onlineAcademyHero = {
  // Rendered as "Online" + italic accent-green "Academy".
  headingStart: "Online",
  headingEnd: "Academy",
  // DRAFT copy (Cam, December 2026), to be confirmed. Note: CLAUDE.md asks for OxfordAQA to be named
  // whenever the GCSE is mentioned; this draft doesn't yet.
  lead: "Live, online learning that helps young people build confidence, creativity and real-world skills – including a pathway to an International GCSE.",
  // Scrolls to the Minerva Virtual Academy or GEC Academy content below.
  cta: "Explore the programme",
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
