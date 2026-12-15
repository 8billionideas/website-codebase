// The parent-facing side (/parents): which programme each region gets, the regions' countries on the
// map, and the copy for /parents, /parents/online-academy and /parents/camps. This is the one place to
// change the region → programme mapping.
//
// Countries are ISO 3166-1 numeric codes, as in world-atlas (node_modules/world-atlas, Natural Earth
// 1:110m). A few territories have no code there, so they're matched by name (countryNames). Pieces of
// a country that lie in another region (an overseas territory drawn as part of its country's shape)
// are moved by mapTerritories below. Places too small for this map (Bahrain, Singapore, the Maldives,
// Réunion, Mayotte, the Canaries) belong to their region but have no shape of their own; families
// there choose their region from the pills or the dropdown. Antarctica isn't drawn.

export type ProgrammeId = "mva" | "gec";

export const programmes: Record<ProgrammeId, { name: string; onlineAcademyHref: string }> = {
  mva: { name: "Minerva Virtual Academy", onlineAcademyHref: "/parents/online-academy" },
  gec: { name: "GEC Academy", onlineAcademyHref: "/parents/online-academy" },
};

export type RegionId =
  | "africa"
  | "middle-east"
  | "uk"
  | "europe"
  | "russia"
  | "india"
  | "pakistan"
  | "china"
  | "southeast-asia"
  | "asia"
  | "oceania"
  | "north-america"
  | "central-america"
  | "south-america";

export interface ParentRegion {
  id: RegionId;
  label: string;
  programme: ProgrammeId;
  countries: string[];
  countryNames?: string[];
  // Where the map's tooltip sits when the region has keyboard focus: [longitude, latitude].
  anchor: [number, number];
}

// In the order of the pills and the "Where are you based?" dropdown.
export const parentRegions: ParentRegion[] = [
  {
    id: "africa",
    label: "Africa",
    programme: "mva",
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
    // The UAE, Saudi Arabia, Qatar, Kuwait, Oman, Jordan, Lebanon, Israel, Palestine, Syria, Iraq, Iran,
    // Yemen and Turkey (Bahrain is too small for this map; Egypt is in Africa).
    countries: ["784", "682", "634", "414", "512", "400", "422", "376", "275", "760", "368", "364", "887", "792"],
    anchor: [45, 27],
  },
  { id: "uk", label: "UK", programme: "mva", countries: ["826"], anchor: [-2, 54] },
  {
    id: "europe",
    label: "Europe",
    programme: "mva",
    // EU and EEA countries, Switzerland, the Western Balkans, Ukraine, Belarus, Moldova and the
    // Caucasus (Georgia, Armenia, Azerbaijan). Ireland is here; the UK and Russia are regions of their own.
    countries: [
      "008", "040", "056", "070", "100", "112", "191", "196", "203", "208", "233", "246", "250", "276",
      "300", "348", "352", "372", "380", "428", "440", "442", "498", "499", "528", "578", "616", "620",
      "642", "688", "703", "705", "724", "752", "756", "804", "807", "268", "051", "031",
    ],
    countryNames: ["Kosovo", "N. Cyprus"],
    anchor: [14, 50],
  },
  { id: "russia", label: "Russia", programme: "mva", countries: ["643"], anchor: [95, 62] },
  { id: "india", label: "India", programme: "mva", countries: ["356"], anchor: [79, 22] },
  { id: "pakistan", label: "Pakistan", programme: "mva", countries: ["586"], anchor: [69, 30] },
  { id: "china", label: "China", programme: "gec", countries: ["156"], anchor: [104, 35] },
  {
    id: "southeast-asia",
    label: "Southeast Asia",
    programme: "mva",
    // Thailand, Vietnam, Malaysia, the Philippines, Indonesia, Cambodia, Laos, Myanmar, Brunei and
    // Timor-Leste (Singapore is too small for this map).
    countries: ["764", "704", "458", "608", "360", "116", "418", "104", "096", "626"],
    anchor: [110, 5],
  },
  {
    id: "asia",
    label: "Asia",
    programme: "mva",
    // Japan, South Korea, North Korea, Mongolia, Taiwan, Bangladesh, Sri Lanka, Nepal, Bhutan,
    // Afghanistan, Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan and Tajikistan (the Maldives are too
    // small for this map).
    countries: ["392", "410", "408", "496", "158", "050", "144", "524", "064", "004", "398", "860", "795", "417", "762"],
    anchor: [68, 45],
  },
  {
    id: "oceania",
    label: "Oceania",
    programme: "mva",
    // Australia, New Zealand, Papua New Guinea and the Pacific islands this map shows: the Solomon
    // Islands, Vanuatu, Fiji and New Caledonia.
    countries: ["036", "554", "598", "090", "548", "242", "540"],
    anchor: [134, -25],
  },
  {
    id: "north-america",
    label: "North America",
    programme: "mva",
    // The United States, Canada, Mexico and Greenland.
    countries: ["840", "124", "484", "304"],
    anchor: [-100, 45],
  },
  {
    id: "central-america",
    label: "Central America",
    programme: "mva",
    // Belize, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica, Panama, and the Caribbean
    // (Cuba, Haiti, the Dominican Republic, Jamaica, the Bahamas, Puerto Rico, Trinidad and Tobago).
    countries: ["084", "320", "340", "222", "558", "188", "591", "192", "332", "214", "388", "044", "630", "780"],
    anchor: [-84, 15],
  },
  {
    id: "south-america",
    label: "South America",
    programme: "mva",
    // Argentina, Bolivia, Brazil, Chile, Colombia, Ecuador, Guyana, Paraguay, Peru, Suriname, Uruguay,
    // Venezuela, the Falkland Islands and (moved below) French Guiana.
    countries: ["032", "068", "076", "152", "170", "218", "328", "600", "604", "740", "858", "862", "238"],
    anchor: [-60, -15],
  },
];

// Pieces of a country's shape that belong to another region, by where they are: the piece of
// `country` whose centre is within 1,000 km of `near` goes to `region`.
export const mapTerritories: { name: string; country: string; near: [number, number]; region: RegionId }[] = [
  // France's shape includes French Guiana.
  { name: "French Guiana", country: "250", near: [-53.2, 3.9], region: "south-america" },
  // Natural Earth draws Crimea as part of Russia; it's shown with Ukraine (Europe), as the UN recognises.
  { name: "Crimea", country: "643", near: [34.3, 45.3], region: "europe" },
];

// Choices stored by earlier versions of /parents (December 2026), mapped to today's regions; any
// other unknown value (e.g. "anz", "rest-of-world" or "other") counts as no choice, so the chooser
// shows again.
export const legacyRegionIds: Record<string, RegionId> = {
  uae: "middle-east",
  "rest-of-asia": "asia",
  australia: "oceania",
  "new-zealand": "oceania",
};

// localStorage key for the parent's choice (src/lib/parent-region.ts).
// Where a region leads, for the map's tooltip and the regions' accessible names on /parents:
// "Middle East – Minerva Virtual Academy", "China – GEC Academy".
export const regionDestination = (region: ParentRegion) => `${region.label} – ${programmes[region.programme].name}`;

export const PARENT_REGION_STORAGE_KEY = "8bi-parent-region";

export const regionById = (id: string | null | undefined) => parentRegions.find((region) => region.id === id) ?? null;

// A stored value (current or legacy) as a region, or null.
export const regionFromStored = (value: string | null | undefined) =>
  regionById(value) ?? (value && Object.hasOwn(legacyRegionIds, value) ? regionById(legacyRegionIds[value]) : null);

// Map markers. Dubai is labelled (the UAE is only a few pixels wide); the UK, New Zealand and the
// Pacific islands get a larger invisible click target. hitRadius is in map units (the map is 960 wide).
export const mapMarkers: { region: RegionId; coordinates: [number, number]; label: string | null; hitRadius: number }[] = [
  { region: "middle-east", coordinates: [55.27, 25.2], label: "Dubai", hitRadius: 10 },
  { region: "uk", coordinates: [-2, 53.5], label: null, hitRadius: 8 },
  { region: "oceania", coordinates: [173, -41], label: null, hitRadius: 13 }, // New Zealand
  { region: "oceania", coordinates: [160, -9.5], label: null, hitRadius: 9 }, // Solomon Islands
  { region: "oceania", coordinates: [167.5, -16], label: null, hitRadius: 9 }, // Vanuatu
  { region: "oceania", coordinates: [165.5, -21.3], label: null, hitRadius: 9 }, // New Caledonia
  { region: "oceania", coordinates: [178, -17.8], label: null, hitRadius: 9 }, // Fiji
];

// The /parents location section (and the chooser on /parents/online-academy before a region is chosen).
export const parentsHero = {
  eyebrow: "ONLINE ACADEMY",
  // Rendered as "The Online Academy," + italic violet "wherever you are." (the eyebrow is violet too).
  headingStart: "The Online Academy,",
  headingEnd: "wherever you are.",
  lead: "Discover our online learning programmes, available to families around the world. Select your location to find out more.",
  // Behind the heading, fading to paper towards the map. An approved site photo (adults only; also the
  // /contact hero). Swap here.
  image: {
    src: "/images/contact/hero-v2.webp",
    alt: "People working at laptops around a long table in a bright, plant-filled office",
  },
  metaTitle: "The Online Academy, wherever you are | 8billionideas",
};

export const regionChooser = {
  label: "Where are you based?",
  placeholder: "Select your location",
  mapLabel: "World map: choose where you’re based",
  // The slim bar on /parents/online-academy: "You’re in: UK · Change location"
  confirmation: "You’re in:",
  changeLocation: "Change location",
};
