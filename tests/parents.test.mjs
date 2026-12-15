// The parent-facing side: the region → programme config (src/content/parents.ts), the parent nav and
// switch, and the /parents pages' wiring.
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

const { parentRegions, programmes, regionById, regionFromStored, legacyRegionIds, mapMarkers, PARENT_REGION_STORAGE_KEY } = parents;
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const atlas = JSON.parse(read("node_modules/world-atlas/countries-110m.json"));
const atlasCountries = atlas.objects.countries.geometries;

test("14 regions in pill and dropdown order, China to GEC Academy, everything else to Minerva Virtual Academy", () => {
  assert.deepEqual(
    parentRegions.map((region) => [region.id, region.label, region.programme]),
    [
      ["africa", "Africa", "mva"],
      ["middle-east", "Middle East", "mva"],
      ["uk", "UK", "mva"],
      ["europe", "Europe", "mva"],
      ["russia", "Russia", "mva"],
      ["india", "India", "mva"],
      ["pakistan", "Pakistan", "mva"],
      ["china", "China", "gec"],
      ["southeast-asia", "Southeast Asia", "mva"],
      ["asia", "Asia", "mva"],
      ["oceania", "Oceania", "mva"],
      ["north-america", "North America", "mva"],
      ["central-america", "Central America", "mva"],
      ["south-america", "South America", "mva"],
    ]
  );
  assert.deepEqual(Object.keys(programmes), ["mva", "gec"]);
  assert.equal(regionById("nowhere"), null);
  assert.equal(regionById(null), null);
  assert.equal(PARENT_REGION_STORAGE_KEY, "8bi-parent-region");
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

test("old stored choices map to the new regions or count as no choice", () => {
  assert.equal(regionFromStored("uae")?.id, "middle-east");
  assert.equal(regionFromStored("china")?.id, "china");
  assert.equal(regionFromStored("uk")?.id, "uk");
  assert.equal(regionFromStored("europe")?.id, "europe");
  assert.equal(regionFromStored("north-america")?.id, "north-america");
  assert.equal(regionFromStored("rest-of-asia")?.id, "asia");
  assert.equal(regionFromStored("australia")?.id, "oceania");
  assert.equal(regionFromStored("new-zealand")?.id, "oceania");
  assert.equal(regionFromStored("rest-of-world"), null);
  assert.equal(regionFromStored("other"), null);
  assert.equal(regionFromStored("anz"), null);
  assert.equal(regionFromStored("constructor"), null);
  assert.equal(regionFromStored(null), null);
  for (const target of Object.values(legacyRegionIds)) assert.ok(regionById(target), target);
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

test("choosing a region goes straight to the Online Academy: no confirmation panel, no deselect", () => {
  const chooser = read("src/components/parents/RegionChooser.tsx");
  // Store, then go (or let the Online Academy page swap its content in place).
  assert.match(chooser, /storeParentRegion\(id\);\s*if \(onChosen\) onChosen\(id\);\s*else router\.push\(programmes\[region\.programme\]\.onlineAcademyHref\);/);
  for (const region of parentRegions) assert.equal(programmes[region.programme].onlineAcademyHref, "/parents/online-academy");
  // No confirmation panel and no clearing from the chooser.
  assert.doesNotMatch(chooser, /confirm|storeParentRegion\(null\)|aria-pressed|selected/);
  assert.equal(parents.regionChooser.onlineAcademyCta, undefined);
  assert.equal(parents.regionChooser.campsLink, undefined);
  // The dropdown always shows the placeholder, so every option (re)chooses.
  assert.match(chooser, /value=""/);
  assert.match(chooser, /<option value="" disabled>\s*\{regionChooser\.placeholder\}\s*<\/option>/);
  assert.equal(parents.regionChooser.placeholder, "Select your location");
  // Map regions (SVG <a>) and pills are links named by the region only; the tooltip shows the name only.
  assert.match(chooser, /<a\s+key=\{shape\.id\}\s+href=\{programmes\[region\.programme\]\.onlineAcademyHref\}\s+aria-label=\{region\.label\}/);
  assert.match(chooser, /<Link\s+href=\{programmes\[region\.programme\]\.onlineAcademyHref\}\s+onClick/);
  assert.match(chooser, /\{tipRegion\.label\}/);
  // No programme or provider names anywhere in the chooser.
  const chooserCode = chooser.split("\n").filter((line) => !line.trim().startsWith("//")).join("\n");
  assert.doesNotMatch(chooserCode, /regionDestination|\.name\b|Minerva|GEC Academy|Virtual Academy/);
  assert.equal(parents.regionDestination, undefined);
  for (const region of parentRegions) assert.doesNotMatch(region.label, /Minerva|GEC|Academy/);
  // China looks like every region.
  assert.doesNotMatch(chooser, /fill-brand|bg-brand|border-brand|programme === "gec"/);
  // "Change location" on the Online Academy brings the map back.
  const sw = read("src/components/parents/OnlineAcademySwitch.tsx");
  assert.match(sw, /if \(region === null \|\| changing\)/);
  assert.match(sw, /setChanging\(true\)/);
  assert.match(sw, /\{regionChooser\.changeLocation\}/);
});

test("parent navigation and the For schools | For parents switch", () => {
  assert.deepEqual(
    nav.parentNavItems.map((item) => [item.label, item.href]),
    [
      ["Online Academy", "/parents/online-academy"],
      ["Camps", "/parents/camps"],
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

test("the Online Academy goes straight into the programme: no hero, a slim You’re in bar", () => {
  assert.equal(parents.onlineAcademyHero, undefined);
  assert.throws(() => read("src/components/parents/OnlineAcademyHero.tsx"));
  assert.match(read("src/components/sections/Hero.tsx"), /<HeroFrame>/);
  const page = read("src/app/parents/online-academy/page.tsx");
  assert.doesNotMatch(page, /hero=/);
  const sw = read("src/components/parents/OnlineAcademySwitch.tsx");
  assert.match(sw, /py-2 text-\[13px\]/);
  assert.match(sw, /\{region\.programme === "gec" \? gec : mva\}/);
});

test("the Online Academy reuses the /minerva and /gec-academy content", () => {
  assert.match(read("src/app/minerva/page.tsx"), /return <MinervaContent \/>;/);
  assert.match(read("src/app/gec-academy/page.tsx"), /return <GecContent \/>;/);
  const page = read("src/app/parents/online-academy/page.tsx");
  assert.match(page, /<OnlineAcademySwitch mva=\{<MinervaContent \/>\} gec=\{<GecContent \/>\} map=\{buildWorldMap\(\)\} \/>/);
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

test("/parents: the centred location section with its background image, and pills under the map", () => {
  assert.equal(parents.parentsHero.eyebrow, "ONLINE ACADEMY");
  const h = parents.parentsHero.heading;
  assert.equal(`${h.start} ${h.italic}${h.end}`, "The Online Academy, wherever you are.");
  assert.equal(h.italic, "wherever you are");
  assert.equal(
    parents.parentsHero.lead,
    "Discover our online learning programmes, available to families around the world. Select your location to find out more."
  );
  assert.equal(parents.parentsHero.image.src, "/images/contact/hero-v2.webp");
  assert.ok(readFileSync(new URL("../public/images/contact/hero-v2.webp", import.meta.url)).length > 0);
  const section = read("src/components/parents/LocationSection.tsx");
  assert.match(section, /text-center/);
  // Violet eyebrow; the heading ink with "wherever you are" italic accent green (no violet in it); a step up in size.
  assert.match(section, /tracking-\[0\.25em\] text-brand">\{parentsHero\.eyebrow\}/);
  assert.equal(section.match(/text-brand/g).length, 1);
  assert.match(section, /\{parentsHero\.heading\.start\} <em className="text-accent">\{parentsHero\.heading\.italic\}<\/em>\s*\{parentsHero\.heading\.end\}/);
  assert.doesNotMatch(section.slice(section.indexOf("<h1"), section.indexOf("</h1>")), /text-brand|<span/);
  assert.match(section, /text-\[44px\] font-light leading-\[1\.1\][^"]*md:text-\[64px\]/);
  assert.match(section, /bg-paper\/70/);
  assert.match(section, /from-paper\/10 via-paper\/55 to-paper/);
  assert.match(section, /to-paper/);
  assert.match(section, /max-w-\[1344px\]/);
  const page = read("src/app/parents/page.tsx");
  assert.match(page, /title: parentsHero\.metaTitle/);
  assert.match(page, /description: parentsHero\.lead/);
  assert.equal(parents.parentsHero.metaTitle, "The Online Academy, wherever you are | 8billionideas");
  const chooser = read("src/components/parents/RegionChooser.tsx");
  assert.match(chooser, /<select/);
});

test("the map is drawn locally: no map services, API keys or tracking", () => {
  const sources = read("src/lib/parent-map.ts") + read("src/components/parents/RegionChooser.tsx") + read("src/lib/parent-region.ts");
  assert.doesNotMatch(sources, /https?:\/\/|apiKey|api_key|trackEvent|gtag/);
  assert.match(read("src/lib/parent-region.ts"), /try \{[\s\S]*localStorage/);
});

test("copy: typographic apostrophes, no em dashes", () => {
  const text = JSON.stringify(parents);
  assert.doesNotMatch(text, /'/);
  const files = [
    "src/content/parents.ts",
    "src/app/parents/page.tsx",
    "src/app/parents/online-academy/page.tsx",
    "src/app/parents/camps/page.tsx",
    "src/components/parents/RegionChooser.tsx",
    "src/components/parents/OnlineAcademySwitch.tsx",
    "src/components/parents/LocationSection.tsx",
    "src/components/layout/AudienceSwitch.tsx",
    "src/app/parents/about/page.tsx",
    "src/app/parents/contact/page.tsx",
    "src/components/contact/ContactContent.tsx",
    "src/components/sections/HeroFrame.tsx",
  ];
  for (const file of files) assert.doesNotMatch(read(file), /—/, file);
  assert.equal(parents.campsComingSoon, undefined);
});
