// The parent-facing side (/parents): the copy for the "home learning" hub (/parents), the International
// GCSE and Online Academy pages, the shared "Where are you in the world?" map section and its enquiry
// pop-up, and the regions' countries on the map. Copy marked "DRAFT – CEO direction, copy to be signed
// off" follows the CEO's direction (December 2026) and still needs sign-off.
//
// Countries are ISO 3166-1 numeric codes, as in world-atlas (node_modules/world-atlas, Natural Earth
// 1:110m). A few territories have no code there, so they're matched by name (countryNames). Pieces of
// a country that lie in another region (an overseas territory drawn as part of its country's shape)
// are moved by mapTerritories below. Places too small for this map (Bahrain, Singapore, the Maldives,
// Réunion, Mayotte, the Canaries) belong to their region but have no shape of their own; families
// there choose their region from the pills or the dropdown. Antarctica isn't drawn.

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
  countries: string[];
  countryNames?: string[];
  // Where the map's tooltip sits when the region has keyboard focus: [longitude, latitude].
  anchor: [number, number];
}

// In the order of the pills and the dropdown.
export const parentRegions: ParentRegion[] = [
  {
    id: "africa",
    label: "Africa",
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
    // The UAE, Saudi Arabia, Qatar, Kuwait, Oman, Jordan, Lebanon, Israel, Palestine, Syria, Iraq, Iran,
    // Yemen and Turkey (Bahrain is too small for this map; Egypt is in Africa).
    countries: ["784", "682", "634", "414", "512", "400", "422", "376", "275", "760", "368", "364", "887", "792"],
    anchor: [45, 27],
  },
  { id: "uk", label: "UK", countries: ["826"], anchor: [-2, 54] },
  {
    id: "europe",
    label: "Europe",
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
  { id: "russia", label: "Russia", countries: ["643"], anchor: [95, 62] },
  { id: "india", label: "India", countries: ["356"], anchor: [79, 22] },
  { id: "pakistan", label: "Pakistan", countries: ["586"], anchor: [69, 30] },
  { id: "china", label: "China", countries: ["156"], anchor: [104, 35] },
  {
    id: "southeast-asia",
    label: "Southeast Asia",
    // Thailand, Vietnam, Malaysia, the Philippines, Indonesia, Cambodia, Laos, Myanmar, Brunei and
    // Timor-Leste (Singapore is too small for this map).
    countries: ["764", "704", "458", "608", "360", "116", "418", "104", "096", "626"],
    anchor: [110, 5],
  },
  {
    id: "asia",
    label: "Asia",
    // Japan, South Korea, North Korea, Mongolia, Taiwan, Bangladesh, Sri Lanka, Nepal, Bhutan,
    // Afghanistan, Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan and Tajikistan (the Maldives are too
    // small for this map).
    countries: ["392", "410", "408", "496", "158", "050", "144", "524", "064", "004", "398", "860", "795", "417", "762"],
    anchor: [68, 45],
  },
  {
    id: "oceania",
    label: "Oceania",
    // Australia, New Zealand, Papua New Guinea and the Pacific islands this map shows: the Solomon
    // Islands, Vanuatu, Fiji and New Caledonia.
    countries: ["036", "554", "598", "090", "548", "242", "540"],
    anchor: [134, -25],
  },
  {
    id: "north-america",
    label: "North America",
    // The United States, Canada, Mexico and Greenland.
    countries: ["840", "124", "484", "304"],
    anchor: [-100, 45],
  },
  {
    id: "central-america",
    label: "Central America",
    // Belize, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica, Panama, and the Caribbean
    // (Cuba, Haiti, the Dominican Republic, Jamaica, the Bahamas, Puerto Rico, Trinidad and Tobago).
    countries: ["084", "320", "340", "222", "558", "188", "591", "192", "332", "214", "388", "044", "630", "780"],
    anchor: [-84, 15],
  },
  {
    id: "south-america",
    label: "South America",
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

export const regionById = (id: string | null | undefined) => parentRegions.find((region) => region.id === id) ?? null;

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

// /parents: the "home learning" hub. DRAFT – CEO direction, copy to be signed off.
export const parentsHub = {
  eyebrow: "HOME LEARNING",
  // Rendered as headingStart + italic accent-green headingItalic.
  headingStart: "Learning for your child,",
  headingItalic: "wherever you are",
  lead: "Whether you’re looking for an internationally recognised qualification or live online learning, we can help.",
  // Behind the heading, fading to paper. An approved site photo (adults only; also the /contact hero).
  image: {
    src: "/images/contact/hero-v2.webp",
    alt: "People working at laptops around a long table in a bright, plant-filled office",
  },
  choicesHeading: "What are you looking for?",
  choices: [
    {
      id: "international-gcse",
      title: "The International GCSE",
      text: "Your child can complete the International GCSE Global Skills Projects, even if their school doesn’t offer it.",
      href: "/parents/international-gcse",
    },
    {
      id: "online-academy",
      title: "The Online Academy",
      text: "Live online learning that builds confidence, creativity and real-world skills.",
      href: "/parents/online-academy",
    },
  ],
  metaTitle: "Learning for your child, wherever you are | 8billionideas",
};

export type ParentInterest = "international-gcse" | "online-academy";

// /parents/international-gcse. DRAFT – CEO direction, copy to be signed off.
export const parentsGcsePage = {
  eyebrow: "INTERNATIONAL GCSE",
  headingStart: "Your child can take the International GCSE",
  headingItalic: "Global Skills Projects",
  lead: "Even if their school doesn’t offer it, your child can complete this skills-based, project-led qualification with us.",
  // "What it is": wording taken word for word from /qualifications (src/content/gcse.ts: the hero
  // and the two projects); no new claims.
  about: {
    heading: "What it is",
    text: "Students earn an International GCSE through two practical projects exploring topics such as sustainability, technology and entrepreneurship. OxfordAQA develops and awards the qualification, with 8billionideas acting as OxfordAQA’s teaching and learning partner for Global Skills Projects.",
    projects: [
      {
        label: "INDIVIDUAL PROJECT",
        text: "Students choose a topic to investigate, carry out research and develop an individual project that demonstrates their understanding, ideas and ability to work independently.",
      },
      {
        label: "GROUP SUSTAINABILITY ACTION PROJECT",
        text: "Students work together to explore a sustainability issue, plan a response and put their ideas into action through a collaborative project.",
      },
    ],
  },
  howItWorks: {
    heading: "How it works for families",
    text: "We’ll partner with one of our virtual schools to bring the qualification into your child’s life. Tell us where you are, and a member of our team will get in touch to talk you through the next steps.",
  },
  metaTitle: "The International GCSE for your child | 8billionideas",
};

// /parents/online-academy. DRAFT – CEO direction, copy to be signed off.
export const parentsOnlineAcademyPage = {
  eyebrow: "ONLINE ACADEMY",
  headingStart: "Live online learning,",
  headingItalic: "wherever you are",
  lead: "Engaging live online programmes that help young people build confidence, creativity and real-world skills.",
  howItWorks: {
    heading: "How it works",
    text: "We’ll partner with one of our virtual schools to bring the Online Academy to your child. Tell us where you are, and a member of our team will get in touch.",
  },
  metaTitle: "Live online learning, wherever you are | 8billionideas",
};

// The "Where are you in the world?" section on both pages: map, pills and dropdown. Choosing a region
// opens the enquiry pop-up.
export const regionSection = {
  // DRAFT – CEO direction, copy to be signed off
  heading: "Where are you in the world?",
  placeholder: "Select your location",
  mapLabel: "World map: choose where you’re based",
};

// The enquiry pop-up (src/components/parents/ParentEnquiryForm.tsx).
// DRAFT – CEO direction, copy to be signed off (the title, labels, field error messages, success
// message and button; the privacy lines and the sending-failed message are the /contact form’s).
export const parentEnquiry = {
  title: "Tell us a bit more",
  regionLabel: "Region:",
  changeRegion: "Change",
  interests: {
    "international-gcse": "International GCSE",
    "online-academy": "Online Academy",
  } satisfies Record<ParentInterest, string>,
  labels: {
    firstName: "Parent first name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    country: "Country",
    childAge: "Child’s age or year group",
    interest: "Interested in",
    message: "Message",
  },
  optional: "(optional)",
  errors: {
    firstName: "Please enter your first name",
    lastName: "Please enter your last name",
    email: "Please enter a valid email address",
    country: "Please enter your country",
    childAge: "Please enter your child’s age or year group",
    interest: "Please choose what you’re interested in",
  },
  submit: "Send enquiry",
  submitting: "Sending…",
  // "Thanks, Sam! A member of our team will be in touch soon."
  success: (firstName: string) => `Thanks, ${firstName}! A member of our team will be in touch soon.`,
  // The /contact form's wording.
  failure: "Something went wrong sending your message. Please try again, or email hello@8billionideas.com.",
  privacy: "For more information on how we use your data, please see our",
  privacyLink: "Privacy Policy",
  consent:
    "By clicking submit below, you consent to allow 8billionideas to store and process the personal information submitted above to provide you the content requested.",
};
