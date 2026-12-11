// The parent-facing side: the region → programme config (src/content/parents.ts), the parent nav and
// switch, and the /parents pages' wiring.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as parents from "../src/content/parents.ts";
import * as nav from "../src/content/nav.ts";

const { parentRegions, programmes, regionById, PARENT_REGION_STORAGE_KEY, REST_OF_WORLD } = parents;
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const atlas = JSON.parse(read("node_modules/world-atlas/countries-110m.json"));
const atlasCountries = atlas.objects.countries.geometries;

test("regions: the dropdown order, China to GEC Academy, everything else to Minerva Virtual Academy", () => {
  assert.deepEqual(
    parentRegions.map((region) => [region.id, region.label, region.programme]),
    [
      ["uae", "UAE", "mva"],
      ["uk", "UK", "mva"],
      ["europe", "Europe", "mva"],
      ["north-america", "North America", "mva"],
      ["anz", "Australia & New Zealand", "mva"],
      ["rest-of-world", "Rest of the world", "mva"],
      ["china", "China", "gec"],
    ]
  );
  assert.deepEqual(Object.keys(programmes), ["mva", "gec"]);
  assert.equal(regionById("china").programme, "gec");
  assert.equal(regionById("nowhere"), null);
  assert.equal(regionById(null), null);
  assert.equal(REST_OF_WORLD, "rest-of-world");
  assert.equal(PARENT_REGION_STORAGE_KEY, "8bi-parent-region");
});

test("every listed country is on the map, and no country is in two regions", () => {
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
  const byId = (id) => parentRegions.find((region) => region.countries.includes(id))?.id;
  assert.equal(byId("784"), "uae");
  assert.equal(byId("826"), "uk");
  assert.equal(byId("156"), "china");
  assert.equal(byId("372"), "europe");
  assert.equal(byId("643"), undefined, "Russia is in Rest of the world");
  assert.equal(byId("158"), undefined, "Taiwan is in Rest of the world");
  assert.equal(regionById("rest-of-world").countries.length, 0);
});

test("parent navigation and the For schools | For parents switch", () => {
  assert.deepEqual(
    nav.parentNavItems.map((item) => [item.label, item.href]),
    [
      ["Online Academy", "/parents/online-academy"],
      ["Camps", "/parents/camps"],
      ["About us", "/about"],
      ["Contact us", "/contact"],
    ]
  );
  assert.deepEqual(nav.audienceSwitch.schools, { label: "For schools", href: "/" });
  assert.deepEqual(nav.audienceSwitch.parents, { label: "For parents", href: "/parents" });
  for (const path of ["/parents", "/parents/online-academy", "/parents/camps"]) assert.ok(nav.isParentsPath(path), path);
  for (const path of ["/", "/parentsx", "/about", "/minerva"]) assert.ok(!nav.isParentsPath(path), path);
  const navbar = read("src/components/layout/Navbar.tsx");
  assert.match(navbar, /const items = parents \? parentNavItems : navItems;/);
  assert.match(navbar, /href=\{parents \? "\/parents" : "\/"\}/);
});

test("/parents pages are noindex, out of the sitemap and without the schools demo band", () => {
  assert.match(read("src/app/parents/layout.tsx"), /robots: \{ index: false, follow: false \}/);
  for (const page of ["src/app/parents/page.tsx", "src/app/parents/online-academy/page.tsx", "src/app/parents/camps/page.tsx"]) {
    assert.match(read(page), /robots: \{ index: false, follow: false \}/, page);
  }
  assert.doesNotMatch(read("src/app/sitemap.ts"), /parents/);
  assert.match(read("src/app/layout.tsx"), /prefixes=\{\["\/parents"\]\}/);
});

test("the Online Academy reuses the /minerva and /gec-academy content", () => {
  assert.match(read("src/app/minerva/page.tsx"), /return <MinervaContent \/>;/);
  assert.match(read("src/app/gec-academy/page.tsx"), /return <GecContent \/>;/);
  assert.match(
    read("src/app/parents/online-academy/page.tsx"),
    /<OnlineAcademySwitch mva=\{<MinervaContent \/>\} gec=\{<GecContent \/>\} \/>/
  );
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
    "src/components/layout/AudienceSwitch.tsx",
  ];
  for (const file of files) assert.doesNotMatch(read(file), /—/, file);
  assert.equal(parents.parentsHero.lead, "Tell us where you’re based and we’ll show you the programmes available for your child.");
  assert.equal(
    parents.campsComingSoon.textBefore + parents.campsComingSoon.linkText + parents.campsComingSoon.textAfter,
    "We’re putting the finishing touches to our camps. Check back soon, or get in touch to find out more."
  );
});
