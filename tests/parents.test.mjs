// The parent-facing side: the hub, the International GCSE and Online Academy pages, the regions on the
// map (src/content/parents.ts), the enquiry pop-up and its HubSpot payload, the parent nav and switch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import * as parents from "../src/content/parents.ts";
import * as nav from "../src/content/nav.ts";

// So src/lib/parent-map.ts loads here as it does in Next: the "@/" alias, and JSON imports.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) return next(new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url).href, context);
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.endsWith(".json")) {
      return { format: "module", source: `export default ${readFileSync(new URL(url), "utf8")};`, shortCircuit: true };
    }
    return next(url, context);
  },
});
const { buildWorldMap, mapPieces } = await import("../src/lib/parent-map.ts");
const enquiry = await import("../src/lib/parent-enquiry.ts");
const hubspot = await import("../src/lib/hubspot.ts");

const { parentRegions, regionById, mapMarkers } = parents;
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const atlas = JSON.parse(read("node_modules/world-atlas/countries-110m.json"));
const atlasCountries = atlas.objects.countries.geometries;

test("14 regions in pill and dropdown order, no programme names", () => {
  assert.deepEqual(
    parentRegions.map((region) => [region.id, region.label]),
    [
      ["africa", "Africa"],
      ["middle-east", "Middle East"],
      ["uk", "UK"],
      ["europe", "Europe"],
      ["russia", "Russia"],
      ["india", "India"],
      ["pakistan", "Pakistan"],
      ["china", "China"],
      ["southeast-asia", "Southeast Asia"],
      ["asia", "Asia"],
      ["oceania", "Oceania"],
      ["north-america", "North America"],
      ["central-america", "Central America"],
      ["south-america", "South America"],
    ]
  );
  for (const region of parentRegions) assert.equal(region.programme, undefined, region.id);
  assert.equal(regionById("nowhere"), null);
  assert.equal(regionById(null), null);
});

test("every listed country is on the map, no country is in two regions, and the key ones are where expected", () => {
  const ids = new Set(atlasCountries.map((country) => country.id));
  const names = new Set(atlasCountries.map((country) => country.properties.name));
  const seen = new Map();
  for (const region of parentRegions) {
    for (const id of region.countries) {
      assert.ok(ids.has(id), `${region.id}: ${id} isn't in world-atlas`);
      assert.ok(!seen.has(id), `${id} is in ${seen.get(id)} and ${region.id}`);
      seen.set(id, region.id);
    }
    for (const name of region.countryNames ?? []) assert.ok(names.has(name), `${region.id}: ${name}`);
  }
  const regionOf = (id) => seen.get(id) ?? null;
  const expected = {
    "784": "middle-east", // UAE
    "682": "middle-east", // Saudi Arabia
    "364": "middle-east", // Iran
    "792": "middle-east", // Turkey
    "818": "africa", // Egypt
    "710": "africa", // South Africa
    "826": "uk",
    "372": "europe", // Ireland
    "804": "europe", // Ukraine
    "112": "europe", // Belarus
    "268": "europe", // Georgia
    "031": "europe", // Azerbaijan
    "643": "russia",
    "356": "india",
    "586": "pakistan",
    "156": "china",
    "764": "southeast-asia", // Thailand
    "360": "southeast-asia", // Indonesia
    "626": "southeast-asia", // Timor-Leste
    "392": "asia", // Japan
    "158": "asia", // Taiwan
    "050": "asia", // Bangladesh
    "398": "asia", // Kazakhstan
    "004": "asia", // Afghanistan
    "036": "oceania", // Australia
    "554": "oceania", // New Zealand
    "598": "oceania", // Papua New Guinea
    "242": "oceania", // Fiji
    "548": "oceania", // Vanuatu
    "484": "north-america", // Mexico
    "304": "north-america", // Greenland
    "192": "central-america", // Cuba
    "591": "central-america", // Panama
    "076": "south-america", // Brazil
    "238": "south-america", // Falkland Islands
  };
  for (const [id, region] of Object.entries(expected)) assert.equal(regionOf(id), region, id);
});

test("every country on the map is in a region, except the French Southern and Antarctic Lands", () => {
  const grey = atlasCountries
    .filter((country) => country.id !== "010")
    .filter(
      (country) =>
        !parentRegions.some(
          (region) => region.countries.includes(country.id) || region.countryNames?.includes(country.properties.name)
        )
    )
    .map((country) => country.properties.name);
  assert.deepEqual(grey, ["Fr. S. Antarctic Lands"]);
});

test("territories go to the region they're in: French Guiana to South America, not Europe", () => {
  const pieces = mapPieces();
  const regionsOf = (id) => [...new Set(pieces.filter((piece) => piece.id === id).map((piece) => piece.region))].sort();
  assert.deepEqual(regionsOf("250"), ["europe", "south-america"]); // France and French Guiana
  assert.deepEqual(regionsOf("643"), ["europe", "russia"]); // Russia and Crimea
  assert.equal(pieces.filter((piece) => piece.id === "250" && piece.region === "south-america").length, 1);
  // Every other multi-part country stays in one region (Alaska, Hawaii, Svalbard, Tasmania, Hainan…).
  for (const id of ["840", "124", "578", "036", "156", "360", "032", "152"]) assert.equal(regionsOf(id).length, 1, id);
});

test("the map: the whole world but Antarctica, every region one merged shape, Natural Earth projection", () => {
  const map = buildWorldMap();
  assert.equal(map.width, 960);
  assert.ok(map.height > 380 && map.height < 520, `height ${map.height}`);
  assert.deepEqual(
    map.regions.map((region) => region.id),
    parentRegions.map((region) => region.id)
  );
  for (const region of map.regions) {
    assert.ok(region.d.length > 100, region.id);
    for (const value of region.anchor) assert.ok(value >= 0 && value <= map.width, `${region.id} anchor`);
  }
  assert.ok(map.unassigned.length > 0 && map.unassigned.length < 400);
  assert.ok(map.regionBorders.length > 0);
  // Countries within a region are dissolved: no country borders are drawn.
  assert.equal(map.borders, undefined);
  assert.match(read("src/lib/parent-map.ts"), /merge\(topology, pieces\.filter\(\(piece\) => piece\.region === region\.id\)\)/);
  assert.match(read("src/lib/parent-map.ts"), /geoNaturalEarth1\(\)\.fitWidth\(MAP_WIDTH/);
});

test("no stored region: the old localStorage choice and its migration are gone", () => {
  for (const name of ["programmes", "legacyRegionIds", "regionFromStored", "PARENT_REGION_STORAGE_KEY", "regionChooser", "parentsHero"])
    assert.equal(parents[name], undefined, name);
  for (const file of ["src/lib/parent-region.ts", "src/components/parents/OnlineAcademySwitch.tsx", "src/components/parents/LocationSection.tsx"])
    assert.throws(() => read(file), file);
  const code = read("src/components/parents/RegionChooser.tsx") + read("src/components/parents/RegionEnquirySection.tsx");
  assert.doesNotMatch(code, /localStorage|parent-region|router\.push|<Link|href=/);
});

test("small places have a bigger target on the map; Dubai is labelled", () => {
  assert.deepEqual(
    mapMarkers.map((marker) => [marker.region, marker.label]),
    [
      ["middle-east", "Dubai"],
      ["uk", null],
      ["oceania", null], // New Zealand
      ["oceania", null], // Solomon Islands
      ["oceania", null], // Vanuatu
      ["oceania", null], // New Caledonia
      ["oceania", null], // Fiji
    ]
  );
});

test("choosing a region opens the enquiry pop-up: map, pills and dropdown, region names only", () => {
  const chooser = read("src/components/parents/RegionChooser.tsx");
  const section = read("src/components/parents/RegionEnquirySection.tsx");
  // Map regions are buttons (Enter or Space), pills are buttons, the dropdown chooses on change.
  assert.match(chooser, /<g\s+key=\{shape\.id\}\s+role="button"\s+tabIndex=\{0\}\s+aria-label=\{region\.label\}\s+aria-haspopup="dialog"/);
  assert.match(chooser, /onClick=\{\(\) => onChoose\(shape\.id\)\}/);
  assert.match(chooser, /if \(event\.key === "Enter" \|\| event\.key === " "\)/);
  assert.match(chooser, /<button\s+type="button"\s+aria-haspopup="dialog"\s+onClick=\{\(\) => onChoose\(region\.id\)\}/);
  assert.match(chooser, /if \(region\) onChoose\(region\.id\);/);
  assert.match(chooser, /value=""/);
  assert.match(chooser, /<option value="" disabled>\s*\{regionSection\.placeholder\}\s*<\/option>/);
  assert.match(chooser, /\{tipRegion\.label\}/);
  const chooserCode = chooser.split("\n").filter((line) => !line.trim().startsWith("//")).join("\n");
  assert.doesNotMatch(chooserCode, /Minerva|GEC|Virtual Academy|programme/);
  assert.doesNotMatch(chooser, /fill-brand|bg-brand|border-brand/);
  // The section: heading, chooser, and the careers pop-out's ModalShell with the region at the top.
  assert.equal(parents.regionSection.heading, "Where are you in the world?");
  assert.equal(parents.regionSection.placeholder, "Select your location");
  assert.match(section, /<RegionChooser map=\{map\} labelledBy=\{headingId\} onChoose=\{open\} \/>/);
  assert.match(section, /variant="scroll-sheet"/);
  assert.match(section, /\{parentEnquiry\.regionLabel\} <span className="font-medium text-ink">\{region\.label\}<\/span>/);
  assert.match(section, /onClick=\{changeRegion\}/);
  assert.equal(parents.parentEnquiry.title, "Tell us a bit more");
  assert.equal(parents.parentEnquiry.regionLabel, "Region:");
  assert.equal(parents.parentEnquiry.changeRegion, "Change");
  // "Interested in" is set from the page.
  assert.match(read("src/app/parents/international-gcse/page.tsx"), /<RegionEnquirySection map=\{buildWorldMap\(\)\} interest="international-gcse" \/>/);
  assert.match(read("src/app/parents/online-academy/page.tsx"), /<RegionEnquirySection map=\{buildWorldMap\(\)\} interest="online-academy" \/>/);
  assert.match(section, /useState<ParentEnquiryValues>\(\(\) => emptyParentEnquiry\(interest\)\)/);
});

test("the enquiry form: fields, labels and required ones", () => {
  const { labels, errors } = parents.parentEnquiry;
  assert.deepEqual(labels, {
    firstName: "Parent first name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    country: "Country",
    childAge: "Child’s age or year group",
    interest: "Interested in",
    message: "Message",
  });
  assert.deepEqual(Object.keys(errors), ["firstName", "lastName", "email", "country", "childAge", "interest"]);
  assert.deepEqual(parents.parentEnquiry.interests, { "international-gcse": "International GCSE", "online-academy": "Online Academy" });
  const form = read("src/components/parents/ParentEnquiryForm.tsx");
  assert.match(form, /const REQUIRED: Field\[\] = \["firstName", "lastName", "email", "country", "childAge", "interest"\];/);
  assert.equal(parents.parentEnquiry.success("Sam"), "Thanks, Sam! A member of our team will be in touch soon.");
  assert.match(parents.parentEnquiry.failure, /hello@8billionideas\.com/);
  assert.match(form, /submitHubspotForm\(\s*PARENT_ENQUIRY_FORM_ID,\s*parentEnquiryFields\(\{ \.\.\.values, interest \}, regionLabel\),\s*undefined,\s*\{ pageName: parentEnquiryPageName\(interest\) \}/);
  assert.match(form, /trackEvent\("generate_lead", \{ \.\.\.PARENT_ENQUIRY_GA, interest: parentInterestForGa\(interest\) \}\)/);
  assert.doesNotMatch(form, /mailto/);
});

test("the HubSpot payload: Contact form for now, help topic from its own options, every answer in the message", () => {
  assert.equal(hubspot.PARENT_ENQUIRY_FORM_ID, "5a358bf0-8a69-4999-8046-b1decabb8d8d");
  assert.equal(hubspot.PARENT_ENQUIRY_FORM_ID, hubspot.HUBSPOT_CONTACT_FORM_ID);
  const values = {
    firstName: " Sam ",
    lastName: "Lee",
    email: "sam@example.com",
    phone: "",
    country: "United Arab Emirates",
    childAge: "Year 9",
    message: "",
  };
  assert.deepEqual(enquiry.parentEnquiryFields({ ...values, interest: "international-gcse" }, "Middle East"), {
    "0-1/firstname": "Sam",
    "0-1/lastname": "Lee",
    "0-1/email": "sam@example.com",
    "0-1/what_can_we_help_with": "International GCSE",
    "0-1/message": [
      "Parent enquiry – International GCSE",
      "Region: Middle East",
      "Country: United Arab Emirates",
      "Phone: Not given",
      "Child’s age/year group: Year 9",
      "Interested in: International GCSE",
      "Message: Not given",
    ].join("\n"),
  });
  const oa = enquiry.parentEnquiryFields({ ...values, phone: "+44 20 0000 0000", message: "Hello", interest: "online-academy" }, "UK");
  assert.equal(oa["0-1/what_can_we_help_with"], "Something else");
  assert.match(oa["0-1/message"], /^Parent enquiry – Online Academy\nRegion: UK\n[\s\S]*Phone: \+44 20 0000 0000\n[\s\S]*Interested in: Online Academy\nMessage: Hello$/);
  // Only options the Contact form's dropdown has (as on /contact).
  const contact = read("src/components/contact/ContactSection.tsx");
  for (const value of Object.values(enquiry.PARENT_HELP_TOPIC_VALUES)) assert.match(contact, new RegExp(`: "${value}",`), value);
  assert.equal(enquiry.parentEnquiryPageName("international-gcse"), "Parents – International GCSE enquiry");
  assert.equal(enquiry.parentEnquiryPageName("online-academy"), "Parents – Online Academy enquiry");
  assert.deepEqual(enquiry.PARENT_ENQUIRY_GA, { form_name: "parent_enquiry" });
  assert.equal(enquiry.parentInterestForGa("online-academy"), "online_academy");
  assert.match(read("src/lib/analytics.ts"), /new Set\(\["form_name", "interest",/);
});

test("parent navigation and the For schools | For parents switch", () => {
  assert.deepEqual(
    nav.parentNavItems.map((item) => [item.label, item.href]),
    [
      ["International GCSE", "/parents/international-gcse"],
      ["Online Academy", "/parents/online-academy"],
      ["About us", "/parents/about"],
      ["Contact us", "/parents/contact"],
    ]
  );
  assert.deepEqual(nav.audienceSwitch.schools, { label: "For schools", href: "/" });
  assert.deepEqual(nav.audienceSwitch.parents, { label: "For parents", href: "/parents" });
  for (const path of ["/parents", "/parents/online-academy", "/parents/camps"]) assert.ok(nav.isParentsPath(path), path);
  for (const path of ["/", "/parentsx", "/about", "/minerva"]) assert.ok(!nav.isParentsPath(path), path);
  const navbar = read("src/components/layout/Navbar.tsx");
  assert.match(navbar, /<div className="bg-ink">\s*<div className="mx-auto flex h-10 max-w-\[75rem\] items-center justify-center px-6 md:justify-end md:px-12">\s*<AudienceSwitch parents=\{parents\} \/>/);
  const pills = read("src/components/layout/AudienceSwitch.tsx");
  assert.match(pills, /bg-accent font-medium text-ink/);
  assert.match(pills, /text-white hover:bg-accent\/20/);
  assert.match(navbar, /const items = parents \? parentNavItems : navItems;/);
  assert.match(navbar, /href=\{parents \? "\/parents" : "\/"\}/);
});

test("/parents pages are noindex, out of the sitemap and without the schools demo band", () => {
  assert.match(read("src/app/parents/layout.tsx"), /robots: \{ index: false, follow: false \}/);
  for (const page of [
    "src/app/parents/page.tsx",
    "src/app/parents/international-gcse/page.tsx",
    "src/app/parents/online-academy/page.tsx",
    "src/app/parents/camps/page.tsx",
    "src/app/parents/about/page.tsx",
    "src/app/parents/contact/page.tsx",
  ]) {
    assert.match(read(page), /robots: \{ index: false, follow: false \}/, page);
  }
  assert.match(read("src/app/parents/about/page.tsx"), /alternates: \{ canonical: "\/about" \}/);
  assert.match(read("src/app/parents/contact/page.tsx"), /alternates: \{ canonical: "\/contact" \}/);
  assert.doesNotMatch(read("src/app/sitemap.ts"), /parents/);
  assert.match(read("src/app/layout.tsx"), /prefixes=\{\["\/parents"\]\}/);
});

test("the International GCSE and Online Academy pages: copy, no Minerva, GEC or camps", () => {
  const gcse = parents.parentsGcsePage;
  assert.equal(gcse.eyebrow, "INTERNATIONAL GCSE");
  assert.equal(`${gcse.headingStart} ${gcse.headingItalic}`, "Your child can take the International GCSE Global Skills Projects");
  assert.equal(gcse.headingItalic, "Global Skills Projects");
  assert.equal(gcse.lead, "Even if their school doesn’t offer it, your child can complete this skills-based, project-led qualification with us.");
  assert.equal(
    gcse.howItWorks.text,
    "We’ll partner with one of our virtual schools to bring the qualification into your child’s life. Tell us where you are, and a member of our team will get in touch to talk you through the next steps."
  );
  // "What it is" is word for word from /qualifications (apostrophes made typographic).
  const qualifications = read("src/content/gcse.ts").replace(/'/g, "’");
  assert.ok(qualifications.includes(gcse.about.text), "about text");
  for (const project of gcse.about.projects) assert.ok(qualifications.includes(project.text), project.label);
  assert.doesNotMatch(JSON.stringify(gcse), /grade|fee|price|£|university|exam|202\d/i);
  const oa = parents.parentsOnlineAcademyPage;
  assert.equal(oa.eyebrow, "ONLINE ACADEMY");
  assert.equal(`${oa.headingStart} ${oa.headingItalic}`, "Live online learning, wherever you are");
  assert.equal(oa.lead, "Engaging live online programmes that help young people build confidence, creativity and real-world skills.");
  assert.equal(
    oa.howItWorks.text,
    "We’ll partner with one of our virtual schools to bring the Online Academy to your child. Tell us where you are, and a member of our team will get in touch."
  );
  // Nothing from /minerva or /gec-academy on the parent side, and no "You’re in" bar.
  const parentFiles = [
    "src/content/parents.ts",
    "src/app/parents/page.tsx",
    "src/app/parents/international-gcse/page.tsx",
    "src/app/parents/online-academy/page.tsx",
    "src/app/parents/layout.tsx",
    "src/components/parents/HubHero.tsx",
    "src/components/parents/ParentPageHero.tsx",
    "src/components/parents/RegionChooser.tsx",
    "src/components/parents/RegionEnquirySection.tsx",
    "src/components/parents/ParentEnquiryForm.tsx",
    "src/lib/parent-enquiry.ts",
  ];
  for (const file of parentFiles) assert.doesNotMatch(read(file), /minerva|\bmva\b|gec|camp|You’re in:|Change location/i, file);
  // The footer drops the /minerva and /gec-academy links on parent pages.
  const footer = read("src/components/layout/Footer.tsx");
  assert.match(footer, /const HIDDEN_ON_PARENT_PAGES = \["\/minerva", "\/gec-academy"\];/);
  assert.match(footer, /!\(parents && HIDDEN_ON_PARENT_PAGES\.includes\(partner\.href \?\? ""\)\)/);
  // /minerva and /gec-academy themselves are untouched and still noindex.
  assert.match(read("src/app/minerva/page.tsx"), /return <MinervaContent \/>;/);
  assert.match(read("src/app/gec-academy/page.tsx"), /return <GecContent \/>;/);
});

test("camps are hidden: out of the parent nav, /parents/camps is the 404, the code kept", async () => {
  const camps = await import("../src/content/camps.ts");
  assert.equal(camps.SHOW_PARENT_CAMPS, false);
  assert.match(read("src/app/parents/camps/page.tsx"), /if \(!SHOW_PARENT_CAMPS\) notFound\(\);/);
  assert.ok(!nav.parentNavItems.some((item) => /camp/i.test(item.label + item.href)));
  assert.ok(read("src/components/camps/CampThemes.tsx").length > 0);
});

test("/parents/about reuses the /about content; /parents/contact is blank for now, the contact content kept", () => {
  assert.match(read("src/app/about/page.tsx"), /return <AboutContent \/>;/);
  assert.match(read("src/app/parents/about/page.tsx"), /return <AboutContent \/>;/);
  assert.match(read("src/app/contact/page.tsx"), /return <ContactContent \/>;/);
  const parentContact = read("src/app/parents/contact/page.tsx");
  assert.doesNotMatch(parentContact, /import .*Contact(Content|Section|Hero)|<Contact/);
  assert.match(parentContact, /return <div className="min-h-\[50vh\] bg-paper py-section" \/>;/);
  assert.match(parentContact, /canonical: "\/contact"/);
  assert.ok(nav.parentNavItems.some((item) => item.label === "Contact us" && item.href === "/parents/contact"));
  assert.match(read("src/components/contact/ContactContent.tsx"), /<ContactSection pageName=\{pageName\} \/>/);
  assert.match(read("src/components/contact/ContactSection.tsx"), /pageName \? \{ pageName \} : undefined\)/);
});

test("/parents: the home learning hub – centred hero with its background image, two choices, no map", () => {
  const hub = parents.parentsHub;
  assert.equal(hub.eyebrow, "HOME LEARNING");
  assert.equal(`${hub.headingStart} ${hub.headingItalic}`, "Learning for your child, wherever you are");
  assert.equal(hub.headingItalic, "wherever you are");
  assert.equal(hub.lead, "Whether you’re looking for an internationally recognised qualification or live online learning, we can help.");
  assert.equal(hub.choicesHeading, "What are you looking for?");
  assert.deepEqual(
    hub.choices.map((choice) => [choice.title, choice.text, choice.href]),
    [
      [
        "The International GCSE",
        "Your child can complete the International GCSE Global Skills Projects, even if their school doesn’t offer it.",
        "/parents/international-gcse",
      ],
      ["The Online Academy", "Live online learning that builds confidence, creativity and real-world skills.", "/parents/online-academy"],
    ]
  );
  assert.equal(hub.image.src, "/images/contact/hero-v2.webp");
  assert.ok(readFileSync(new URL("../public/images/contact/hero-v2.webp", import.meta.url)).length > 0);
  const hero = read("src/components/parents/HubHero.tsx");
  assert.match(hero, /text-center/);
  assert.match(hero, /\{parentsHub\.headingStart\} <em className="text-accent">\{parentsHub\.headingItalic\}<\/em>/);
  assert.match(hero, /text-\[44px\] font-light leading-\[1\.1\][^"]*md:text-\[64px\]/);
  const page = read("src/app/parents/page.tsx");
  assert.match(page, /title: parentsHub\.metaTitle/);
  assert.match(page, /description: parentsHub\.lead/);
  // Careers-card hover; the whole card is the link; no map.
  assert.match(page, /hover:border-accent hover:shadow-\[inset_0_0_0_1px_var\(--color-accent\)/);
  assert.match(page, /motion-safe:hover:-translate-y-0\.5/);
  assert.match(page, /after:absolute after:inset-0/);
  assert.doesNotMatch(page, /buildWorldMap|RegionChooser|RegionEnquirySection/);
});

test("new copy is marked for sign-off", () => {
  const source = read("src/content/parents.ts");
  for (const name of ["parentsHub", "parentsGcsePage", "parentsOnlineAcademyPage"]) {
    const at = source.indexOf(`export const ${name} =`);
    assert.ok(source.slice(Math.max(0, at - 200), at).includes("DRAFT – CEO direction, copy to be signed off"), name);
  }
  for (const name of ["regionSection", "parentEnquiry"]) {
    const at = source.indexOf(`export const ${name} =`);
    assert.ok(source.slice(Math.max(0, at - 400), at + 120).includes("DRAFT – CEO direction, copy to be signed off"), name);
  }
});

test("the map is drawn locally: no map services, API keys or tracking", () => {
  const sources = read("src/lib/parent-map.ts") + read("src/components/parents/RegionChooser.tsx");
  assert.doesNotMatch(sources, /https?:\/\/|apiKey|api_key|trackEvent|gtag/);
});

test("copy: typographic apostrophes, no em dashes", () => {
  const text = JSON.stringify(parents);
  assert.doesNotMatch(text, /'/);
  const files = [
    "src/content/parents.ts",
    "src/app/parents/page.tsx",
    "src/app/parents/international-gcse/page.tsx",
    "src/app/parents/online-academy/page.tsx",
    "src/app/parents/camps/page.tsx",
    "src/components/parents/RegionChooser.tsx",
    "src/components/parents/RegionEnquirySection.tsx",
    "src/components/parents/ParentEnquiryForm.tsx",
    "src/components/parents/HubHero.tsx",
    "src/components/parents/ParentPageHero.tsx",
    "src/lib/parent-enquiry.ts",
    "src/components/layout/AudienceSwitch.tsx",
    "src/app/parents/about/page.tsx",
    "src/app/parents/contact/page.tsx",
    "src/components/contact/ContactContent.tsx",
    "src/components/sections/HeroFrame.tsx",
  ];
  for (const file of files) assert.doesNotMatch(read(file), /—/, file);
  assert.equal(parents.campsComingSoon, undefined);
});
