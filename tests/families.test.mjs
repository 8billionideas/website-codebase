// The parent-facing side, "Families" (/families, December 2026): the homepage, the International GCSE and Online Academy pages, the contact
// page, the shared enquiry pop-up and its HubSpot payload, the country list, the parent nav and
// switch, SEO, and the content rules (no partner names, prices or unconfirmed claims).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import * as parents from "../src/content/families.ts";
import * as nav from "../src/content/nav.ts";
import { FAMILIES_NOT_FOUND_META, PAGE_META } from "../src/content/page-meta.ts";

// So modules importing "@/…" load here as they do in Next.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) return next(new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url).href, context);
    return next(specifier, context);
  },
});
const enquiry = await import("../src/lib/parent-enquiry.ts");
const hubspot = await import("../src/lib/hubspot.ts");
const countries = await import("../src/lib/countries.ts");
const siteConfig = await import("../src/lib/site-config.ts");

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const exists = (path) => existsSync(new URL(`../${path}`, import.meta.url));
// Source without its comments, so notes about what was left out don't count as mentions.
const code = (path) =>
  read(path)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"))
    .join("\n");

const PARENT_PAGES = [
  "src/app/families/page.tsx",
  "src/app/families/international-gcse/page.tsx",
  "src/app/families/online-academy/page.tsx",
  "src/app/families/contact/page.tsx",
  "src/app/families/about/page.tsx",
];
const PARENT_COMPONENTS = [
  "src/components/parents/ParentPageHero.tsx",
  "src/components/parents/ParentSectionHeading.tsx",
  "src/components/parents/ParentCards.tsx",
  "src/components/parents/ParentSkills.tsx",
  "src/components/parents/ParentSkillCard.tsx",
  "src/components/parents/ParentLearningAreas.tsx",
  "src/components/parents/ParentLearningAreaTiles.tsx",
  "src/components/parents/ParentLearningAreaDots.tsx",
  "src/components/parents/ParentTimeline.tsx",
  "src/components/parents/ParentThemeTabs.tsx",
  "src/components/parents/ParentEnquiryBand.tsx",
  "src/components/parents/ParentEnquiryForm.tsx",
  "src/components/parents/ParentEnquiryModal.tsx",
  "src/components/parents/ParentEnquiryProvider.tsx",
  "src/components/parents/EnquireButton.tsx",
  "src/components/parents/FamiliesGetInTouch.tsx",
  "src/components/parents/FamiliesEmailPill.tsx",
  "src/components/parents/CountryCombobox.tsx",
  "src/components/parents/ParentPathwayCards.tsx",
  "src/components/parents/ParentFamilyCards.tsx",
  "src/components/parents/ParentReveal.tsx",
  "src/components/parents/ParentWhyMatters.tsx",
  "src/components/parents/ParentAssessmentBar.tsx",
  "src/components/parents/ParentSchoolsBand.tsx",
  "src/components/parents/ParentWhoFor.tsx",
  "src/components/parents/ParentWhoForPicker.tsx",
  "src/components/parents/ParentSteps.tsx",
  "src/components/parents/ParentImageSlot.tsx",
];
// With the pages' titles and descriptions (not the hidden camps page's).
const familiesMeta = Object.entries(PAGE_META).filter(([path]) => path.startsWith("/families") && path !== "/families/camps");
const parentCopy = () =>
  JSON.stringify(parents) + JSON.stringify([familiesMeta.map(([, meta]) => meta), FAMILIES_NOT_FOUND_META]) + parents.parentEnquiry.success("Sam");

test("the map, region pills, region routing and stored region are gone", () => {
  for (const file of [
    "src/components/parents/RegionChooser.tsx",
    "src/components/parents/RegionEnquirySection.tsx",
    "src/components/parents/LocationSection.tsx",
    "src/components/parents/OnlineAcademySwitch.tsx",
    "src/lib/parent-map.ts",
    "src/lib/parent-region.ts",
  ]) {
    assert.ok(!exists(file), file);
  }
  for (const name of ["parentRegions", "mapMarkers", "mapTerritories", "regionById", "regionSection", "parentsHub"]) {
    assert.equal(parents[name], undefined, name);
  }
  const pkg = JSON.parse(read("package.json"));
  for (const dep of ["d3-geo", "topojson-client", "world-atlas"]) {
    assert.equal(pkg.dependencies?.[dep], undefined, dep);
  }
  for (const file of [...PARENT_PAGES, ...PARENT_COMPONENTS]) {
    assert.doesNotMatch(read(file), /localStorage|parent-map|RegionChooser|Where are you in the world/, file);
  }
});

test("parent navigation: Home and three links, Enquire now on the right and in the mobile menu, the switch kept", () => {
  assert.deepEqual(
    nav.parentNavItems.map((item) => [item.label, item.href]),
    [
      ["Home", "/families"],
      ["International GCSE", "/families/international-gcse"],
      ["Online Academy", "/families/online-academy"],
      ["About us", "/families/about"],
    ]
  );
  // Home is active on /families only, not on every page under it.
  assert.equal(nav.parentNavItems[0].exact, true);
  assert.match(read("src/components/layout/Navbar.tsx"), /pathname === item\.href \|\| \(!item\.exact && pathname\.startsWith/);
  assert.deepEqual(nav.audienceSwitch.schools, { label: "For schools", href: "/" });
  assert.deepEqual(nav.audienceSwitch.parents, { label: "For families", href: "/families" });
  for (const path of ["/families", "/families/online-academy", "/families/camps"]) assert.ok(nav.isParentsPath(path), path);
  for (const path of ["/", "/familiesx", "/about", "/minerva"]) assert.ok(!nav.isParentsPath(path), path);
  // The bar is a nav named "Site sections"; the current side has aria-current="page" (kept when the
  // ROAR pill was removed, December 2026).
  assert.equal(nav.audienceSwitch.label, "Site sections");
  assert.equal(nav.audienceSwitch.roar, undefined);
  const audienceSwitch = read("src/components/layout/AudienceSwitch.tsx");
  assert.match(audienceSwitch, /<nav aria-label=\{audienceSwitch\.label\}>/);
  assert.match(audienceSwitch, /aria-current=\{side\.active \? "page" : undefined\}/);
  assert.doesNotMatch(audienceSwitch, /roar/i);
  const navbar = read("src/components/layout/Navbar.tsx");
  assert.match(navbar, /<AudienceSwitch parents=\{parents\} \/>/);
  assert.match(navbar, /const items = parents \? parentNavItems : navItems;/);
  assert.match(navbar, /href=\{parents \? "\/families" : "\/"\}/);
  assert.match(navbar, /\{parents && <EnquireButton className="focus-visible:ring-accent!" \/>\}/);
  assert.match(navbar, /<EnquireButton\s+className="w-full focus-visible:ring-accent!"\s+onBeforeOpen=\{closeMobile\}\s+returnFocusTo=\{\(\) => menuToggleRef\.current\}/);
  // Login and Request a demo stay schools-only.
  assert.equal(navbar.match(/\{!parents && \(/g)?.length, 2);
  assert.equal(parents.ENQUIRE_NOW, "Enquire now");
});

test("one shared enquiry pop-up: the root layout's provider, loaded on first use, a fresh form each time", () => {
  const layout = read("src/app/layout.tsx");
  assert.match(layout, /<ParentEnquiryProvider>[\s\S]*<Navbar \/>[\s\S]*<Footer \/>[\s\S]*<\/ParentEnquiryProvider>/);
  const provider = read("src/components/parents/ParentEnquiryProvider.tsx");
  assert.match(provider, /dynamic\(\(\) => import\("@\/components\/parents\/ParentEnquiryModal"\), \{ ssr: false \}\)/);
  assert.match(provider, /\{FAMILIES_ENQUIRY_FORM_ENABLED && session > 0 && \(/);
  assert.match(provider, /key=\{session\}/);
  const modal = read("src/components/parents/ParentEnquiryModal.tsx");
  assert.match(modal, /variant="scroll-sheet"/);
  assert.match(modal, /\{parentEnquiry\.title\}/);
  assert.match(read("src/components/parents/EnquireButton.tsx"), /aria-haspopup="dialog"/);
  // Every page has an Enquire now: the hero buttons and the closing band.
  assert.match(read("src/components/parents/ParentPageHero.tsx"), /enquire && <EnquireButton/);
  for (const page of PARENT_PAGES.slice(0, 3)) assert.match(read(page), /<ParentPageHero/, page);
  assert.match(read("src/components/parents/ParentEnquiryBand.tsx"), /<EnquireButton/);
});

test("Interested in is set by the page; HubSpot's page name says where it was sent from", () => {
  assert.deepEqual(parents.parentEnquiryPage("/families/international-gcse"), { name: "International GCSE", interest: "international-gcse" });
  assert.deepEqual(parents.parentEnquiryPage("/families/online-academy"), { name: "Online Academy", interest: "online-academy" });
  assert.deepEqual(parents.parentEnquiryPage("/families"), { name: "Home", interest: "" });
  assert.deepEqual(parents.parentEnquiryPage("/families/about"), { name: "About us", interest: "" });
  assert.deepEqual(parents.parentEnquiryPage("/families/contact"), { name: "Contact us", interest: "" });
  assert.equal(enquiry.parentEnquiryPageName("International GCSE"), "Families – International GCSE enquiry");
  assert.equal(enquiry.parentEnquiryPageName("Home"), "Families – Home enquiry");
  assert.deepEqual(parents.parentEnquiryPage("/families/unknown"), { name: "Families", interest: "" });
  assert.match(read("src/app/families/contact/page.tsx"), /<ParentEnquiryForm initialInterest="" pageName="Contact us" \/>/);
});

test("the enquiry form: fields, labels, required ones and options", () => {
  const { labels, interests, schoolingOptions, errors } = parents.parentEnquiry;
  assert.deepEqual(labels, {
    firstName: "Parent first name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone / WhatsApp",
    country: "Country",
    childAge: "Child’s age",
    yearGroup: "Year group or grade",
    schooling: "Current schooling",
    interest: "Interested in",
    message: "Message",
  });
  assert.deepEqual(schoolingOptions, ["Attends a school", "Home-schooled", "Other"]);
  assert.deepEqual(interests, {
    "international-gcse": "International GCSE",
    "online-academy": "Online Academy",
    "not-sure": "Not sure yet",
  });
  assert.deepEqual(Object.keys(errors), ["firstName", "lastName", "email", "country", "childAge", "schooling", "interest"]);
  const form = read("src/components/parents/ParentEnquiryForm.tsx");
  assert.match(form, /const REQUIRED: Field\[\] = \["firstName", "lastName", "email", "country", "childAge", "schooling", "interest"\];/);
  assert.match(form, /<CountryCombobox/);
  assert.match(form, /type="radio"/);
  assert.match(form, /type="checkbox"\s+name="optIn"/);
  // Unticked by default.
  assert.equal(enquiry.emptyParentEnquiry("").optIn, false);
  assert.equal(parents.parentEnquiry.success("Sam"), "Thanks, Sam! A member of our team will be in touch soon.");
  assert.match(parents.parentEnquiry.failure, /hello@8billionideas\.com/);
});

test("Country: every country, searchable, with other names", () => {
  const { COUNTRIES, searchCountries, matchCountry } = countries;
  assert.ok(COUNTRIES.length > 240, `${COUNTRIES.length}`);
  assert.equal(new Set(COUNTRIES).size, COUNTRIES.length);
  for (const name of ["United Kingdom", "United Arab Emirates", "China", "India", "Pakistan", "Nigeria", "Brazil", "Kosovo", "Palestine", "Hong Kong"]) {
    assert.ok(COUNTRIES.includes(name), name);
  }
  assert.ok(!COUNTRIES.includes("Antarctica"));
  assert.doesNotMatch(COUNTRIES.join("|"), / & /);
  assert.equal(searchCountries("uni")[0], "United Arab Emirates");
  assert.ok(searchCountries("uk").includes("United Kingdom"));
  assert.ok(searchCountries("Arab").includes("United Arab Emirates"));
  assert.equal(searchCountries("").length, COUNTRIES.length);
  assert.deepEqual(searchCountries("zzzz"), []);
  assert.equal(matchCountry("uae"), "United Arab Emirates");
  assert.equal(matchCountry("united kingdom"), "United Kingdom");
  assert.equal(matchCountry("cote d'ivoire"), "Côte d’Ivoire");
  assert.equal(matchCountry("Turkey"), "Türkiye");
  assert.equal(matchCountry("Atlantis"), null);
  const combobox = read("src/components/parents/CountryCombobox.tsx");
  assert.match(combobox, /role="combobox"/);
  assert.match(combobox, /role="listbox"/);
  assert.match(combobox, /aria-activedescendant/);
});

test("the HubSpot payload: Contact form for now, help topic from its own options, every answer in the message", () => {
  assert.equal(hubspot.PARENT_ENQUIRY_FORM_ID, "5a358bf0-8a69-4999-8046-b1decabb8d8d");
  assert.equal(hubspot.PARENT_ENQUIRY_FORM_ID, hubspot.HUBSPOT_CONTACT_FORM_ID);
  const values = {
    ...enquiry.emptyParentEnquiry("online-academy"),
    firstName: " Sam ",
    lastName: "Lee",
    email: "sam@example.com",
    country: "United Arab Emirates",
    childAge: "12",
    schooling: "Home-schooled",
    message: "Hello",
  };
  assert.deepEqual(enquiry.parentEnquiryFields(values), {
    "0-1/firstname": "Sam",
    "0-1/lastname": "Lee",
    "0-1/email": "sam@example.com",
    "0-1/what_can_we_help_with": "Something else",
    "0-1/message": [
      "Parent enquiry – Online Academy",
      "Country: United Arab Emirates",
      "Phone / WhatsApp: Not given",
      "Child’s age: 12",
      "Child’s current year group: Not given",
      "Current schooling: Home-schooled",
      "Interested in: Online Academy",
      "Updates by email: No",
      "Message: Hello",
    ].join("\n"),
  });
  assert.equal(enquiry.parentEnquiryFields({ ...values, interest: "international-gcse" })["0-1/what_can_we_help_with"], "International GCSE");
  assert.equal(enquiry.parentEnquiryFields({ ...values, interest: "not-sure" })["0-1/what_can_we_help_with"], "Something else");
  // The Contact form's own dropdown values (as on /contact).
  const contact = read("src/components/contact/ContactSection.tsx");
  for (const value of Object.values(enquiry.PARENT_HELP_TOPIC_VALUES)) assert.ok(contact.includes(`"${value}"`), value);
  // The marketing checkbox: the Contact form's subscription, sent only when ticked.
  assert.equal(enquiry.parentEnquiryConsent(false), undefined);
  assert.deepEqual(enquiry.parentEnquiryConsent(true).consent.communications, [
    { value: true, subscriptionTypeId: 7269415, text: parents.parentEnquiry.optIn },
  ]);
  assert.match(contact, /const UPDATES_SUBSCRIPTION_TYPE_ID = 7269415;/);
  // GA4: the interest only.
  assert.deepEqual(enquiry.PARENT_ENQUIRY_GA, { form_name: "parent_enquiry" });
  assert.equal(enquiry.parentInterestForGa("not-sure"), "not_sure");
  assert.match(read("src/lib/analytics.ts"), /"interest"/);
});

test("SEO: the homepage, both pages and contact are indexable with their own titles, in the sitemap", () => {
  assert.doesNotMatch(read("src/app/families/layout.tsx"), /robots:/);
  const canonicals = {
    "src/app/families/page.tsx": "/families",
    "src/app/families/international-gcse/page.tsx": "/families/international-gcse",
    "src/app/families/online-academy/page.tsx": "/families/online-academy",
    "src/app/families/contact/page.tsx": "/families/contact",
  };
  for (const [page, canonical] of Object.entries(canonicals)) {
    const source = read(page);
    assert.doesNotMatch(source, /index: false/, page);
    assert.ok(source.includes(`export const metadata: Metadata = pageMetadata("${canonical}");`), page);
  }
  assert.equal(familiesMeta.length, 5);
  // /families/about has its own canonical (its own content since December 2026) but stays noindex and out
  // of the sitemap until its copy is confirmed; camps stays hidden and noindex.
  assert.match(read("src/app/families/about/page.tsx"), /alternates: \{ canonical: "\/families\/about" \}/);
  assert.match(read("src/app/families/camps/page.tsx"), /pageMetadata\("\/families\/camps", \{ index: false \}\)/);
  const sitemap = read("src/app/sitemap.ts");
  for (const path of Object.values(canonicals)) assert.ok(sitemap.includes(`"${path}",`), path);
  assert.doesNotMatch(sitemap, /"\/families\/(about|camps)"/);
  assert.match(read("src/app/layout.tsx"), /prefixes=\{\["\/families"\]\}/);
});

test("footer and links: no Minerva or GEC anywhere; no partner pages on the parent side; the pages kept noindex", () => {
  assert.deepEqual(
    siteConfig.footerPartners.map((partner) => partner.label),
    ["Money Masters (with Zoud)", "ROAR with Lions Clubs", "CityFibre"]
  );
  const footer = read("src/components/layout/Footer.tsx");
  assert.match(footer, /const partners = parents\s+\? \[\]/);
  assert.match(footer, /\{partners\.length > 0 && \(/);
  // The parent pages' footer (voice review, December 2026): families links and "For schools", no Pricing or
  // schools pages; the logo goes to /families. The schools footer is unchanged.
  assert.deepEqual(
    nav.parentFooterColumns.flatMap((column) => column.links.map((link) => `${link.label} ${link.href}`)),
    ["Families home /families", "International GCSE /families/international-gcse", "Online Academy /families/online-academy", "About us /families/about", "Contact us /families/contact", "For schools /"]
  );
  assert.match(footer, /\{parents \? \(\s*<nav aria-label="Footer"[^>]*>\s*\{parentFooterColumns\.map/);
  assert.match(footer, /href=\{parents \? "\/families" : "\/"\}/);
  for (const link of ["/pricing", "/curriculum", "/qualifications", "/case-studies", "/careers", "/cv-workshop"]) assert.ok(footer.includes(`href="${link}"`), link);
  assert.equal(parents.parentEnquiry.title, "Tell us about your child");
  // No links to /minerva or /gec-academy outside those pages' own files.
  const files = [
    "src/lib/site-config.ts",
    "src/components/layout/Footer.tsx",
    "src/components/layout/Navbar.tsx",
    "src/content/nav.ts",
    "src/app/sitemap.ts",
    ...PARENT_PAGES,
    ...PARENT_COMPONENTS,
  ];
  for (const file of files) assert.doesNotMatch(code(file), /"\/minerva"|"\/gec-academy"|href=["{][^"}]*(minerva|gec-academy)/, file);
  assert.match(read("src/app/minerva/page.tsx"), /pageMetadata\("\/minerva", \{ index: false \}\)/);
  assert.match(read("src/app/gec-academy/page.tsx"), /pageMetadata\("\/gec-academy", \{ index: GEC_PAGE_INDEXABLE \}\)/);
  assert.equal(read("src/content/gec-academy.ts").includes("export const GEC_PAGE_INDEXABLE = false;"), true);
  assert.doesNotMatch(read("src/app/sitemap.ts"), /"\/(minerva|gec-academy)"/);
});

test("content rules: no partner names, prices, codes, unconfirmed claims or testimonials on /families", () => {
  const banned =
    /minerva|\bmva\b|\bgec\b|typeform|canvas|SIB25|sibling|discount|normally costs|first global|1,000\+|IEPQ|Sarah M|camp|safeguard|24\/7|experienced teachers|\blive (online|sessions?|lessons?|class)/i;
  // "first global" bans claims to a first global qualification; the /families/about classroom photo's alt text
  // (Cam, December 2026) is about a class's first lesson, so that one phrase is left out of the check.
  const classroomAlt = "students starting their first Global Skills Projects lesson";
  assert.ok(parents.aboutImages.internationalGcse.alt.endsWith(classroomAlt));
  assert.doesNotMatch(parentCopy().replaceAll(classroomAlt, ""), banned);
  // No prices (currency signs are only checked in the copy: "$" is code in the components). "How much
  // does it cost?" is answered without figures.
  assert.doesNotMatch(parentCopy(), /[£$€]|\d\s?(gbp|usd|aed)|\bper (student|year|month|term)\b|\bfee\b|\bpaid\b/i);
  // No school language on the pages (the enquiry form keeps its "Child’s current year group" field); the
  // Online Academy's timeline gives ages, not year groups.
  const pageCopy = JSON.stringify([
    parents.parentsHome,
    parents.parentsGcsePage,
    parents.parentsOnlineAcademyPage,
    parents.parentSkills,
    parents.parentLearningAreas,
    parents.parentsAboutPage,
  ]);
  assert.doesNotMatch(pageCopy, /pillar|year groups?|your school\b|teachers deliver|curriculum mapping|key stage|\bYears? [3-9]\b|\bYears? 1[0-3]\b/i);
  for (const file of [...PARENT_PAGES, ...PARENT_COMPONENTS, "src/lib/parent-enquiry.ts"]) {
    assert.doesNotMatch(code(file), banned, file);
  }
  // Partner-neutral: virtual school partners, never named.
  assert.match(parents.parentsGcsePage.fromHome.text, /one of our virtual school partners/);
  // The ages answers match the Online Academy timeline (DRAFT, December 2026).
  assert.equal(
    parents.parentsOnlineAcademyPage.faq.items[0].paragraphs[0],
    "From age 5 to 18. Children aged 5–11 learn across our eight learning areas, students aged 11–12 can take our foundation course, students aged 13–14 can work towards the International GCSE Global Skills Projects, and students aged 14–18 can continue building career and life skills."
  );
  assert.equal(
    parents.parentsGcsePage.faq.items[0].paragraphs[0],
    "Students aged 11–12 can start with our foundation course, then move on to the International GCSE Global Skills Projects at 13–14. Younger children aged 5–11 can join the Online Academy."
  );
});

// The order a page's sections appear in its JSX.
const sectionOrder = (page, names) => {
  const source = read(page);
  const positions = names.map((name) => source.indexOf(name));
  positions.forEach((position, i) => assert.ok(position > -1, `${page}: ${names[i]}`));
  assert.deepEqual([...positions].sort((x, y) => x - y), positions, `${page}: order`);
};
const THREE_PAGES = PARENT_PAGES.slice(0, 3);

test("parent pages are their own: set images only (the /families and GCSE heroes, the GCSE page), no school sections, no How it works band", () => {
  for (const file of [...THREE_PAGES, ...PARENT_COMPONENTS]) {
    const source = code(file);
    // The heroes (the GCSE page's "Why it matters" photo was removed, December 2026), and the image slots of /families' "Learning that works for your
    // family" cards (their paths in families.ts) and the partner-schools band's logo image; and /families/about's image slots (ParentImageSlot); and /families/contact's student photo (FamiliesGetInTouch).
    if (!["src/components/parents/ParentPageHero.tsx", "src/components/parents/ParentFamilyCards.tsx", "src/components/parents/ParentSchoolsBand.tsx", "src/components/parents/ParentImageSlot.tsx", "src/components/parents/FamiliesGetInTouch.tsx"].includes(file)) {
      assert.doesNotMatch(source, /next\/image|<img\b|<Image\b/, file);
    }
    assert.doesNotMatch(
      source,
      /PillarCarousel|CriticalCurriculum|LessonExplorer|Progression|PlatformBand|SkillsFramework|QualificationSection|HeroFrame|BookDemoSection|CurriculumConnections|components\/(sections\/(?!Faq)|gcse\/|curriculum\/)/,
      file
    );
  }
  // The school components are back to their own (no parent props).
  for (const file of ["src/components/sections/QualificationSection.tsx", "src/components/curriculum/LessonExplorer.tsx", "src/components/shared/BookDemoSection.tsx"]) {
    assert.doesNotMatch(read(file), /components\/parents|ParentEnquiry|parentEnquiry|\bparents\b/, file);
  }
  assert.ok(!exists("src/components/gcse/QualificationsHero.tsx"));
  // Every page closes with the enquiry band; the "How it works" band is gone.
  for (const page of THREE_PAGES) {
    // /families gives the band its own heading, line, button and interest.
    sectionOrder(page, ["<ParentPageHero", page === "src/app/families/page.tsx" ? "<ParentEnquiryBand" : "<ParentEnquiryBand />"]);
    assert.doesNotMatch(read(page), /ParentHowItWorks/, page);
  }
  assert.ok(!exists("src/components/parents/ParentHowItWorks.tsx"));
  assert.equal(parents.parentHowItWorks, undefined);
  // The GCSE page's "Why it matters" photo is no longer used (December 2026) but kept, with a note that its
  // source/licence was never confirmed.
  assert.equal(parents.parentsGcsePage.why.image, undefined);
  assert.ok(exists("public/images/families/gcse-why-it-matters.webp"));
  assert.match(read("src/content/families.ts"), /gcse-why-it-matters\.webp, is kept in\s*\/\/ public\/images but no longer used: its source\/licence was never confirmed/);
  // The partner-schools band under "Why families choose 8billionideas" (December 2026): its logo image,
  // flagged until the schools' permission is confirmed; collapsed it's a button that opens the panel.
  const schools = parents.parentsHome.whyUs.schools;
  // Out of public/ while it has the GEMS crests, so it can't be opened by its address.
  assert.equal(schools.image.src, null);
  assert.ok(!exists("public/images/families/school-logos.webp") && exists("assets-private/families/school-logos.webp"));
  assert.equal(schools.image.alt, "Logos of schools that have partnered with 8billionideas");
  assert.equal(`${schools.headingStart} ${schools.headingItalic}`, "Schools we’ve worked with");
  assert.equal(schools.caption, "A selection of the more than 350 schools we’ve worked with");
  assert.match(read("src/content/families.ts"), /LOGO PERMISSIONS TO BE CONFIRMED BEFORE LAUNCH/);
  const band = read("src/components/parents/ParentSchoolsBand.tsx");
  for (const pattern of [
    /role=\{open \? "region" : "button"\}/,
    /aria-expanded=\{open \? undefined : false\}/,
    /\[clip-path:polygon\(0_36px,100%_0,100%_100%,0_100%\)\] min-\[860px\]:\[clip-path:polygon\(0_70px,100%_0,100%_100%,0_100%\)\]/,
    /const COLLAPSED_HEIGHT = 420;/,
    /event\.key === "Escape"/,
    /event\.stopPropagation\(\)/,
    /scrollIntoView\(\{ block: "center"/,
    /motion-reduce:transition-none/,
  ]) {
    assert.match(band, pattern);
  }
  sectionOrder("src/app/families/page.tsx", ["whyUs.stats", "<ParentSchoolsBand />", "<Faq"]);
  // Hidden until the GEMS crests are out of the image and the logo permissions are confirmed (December 2026).
  assert.equal(parents.SHOW_FAMILIES_SCHOOL_LOGOS, false);
  assert.match(read("src/app/families/page.tsx"), /\{SHOW_FAMILIES_SCHOOL_LOGOS && <ParentSchoolsBand \/>\}/);
  assert.match(read("src/app/families/page.tsx"), /bg-ink pt-section-tight \$\{SHOW_FAMILIES_SCHOOL_LOGOS \? "pb-12" : "pb-section-tight"\}/);
  // The /families and /families/international-gcse heroes' background images, their paths, alt text and
  // crops in families.ts; the Online Academy hero has its illustration (decorative, alt "").
  const heroImages = [
    ["src/app/families/page.tsx", parents.parentsHome.hero.image, "/images/parents/parents-hero.webp", "A student smiling while learning on a laptop at home, with a model wind turbine and notebooks on the desk."],
    ["src/app/families/international-gcse/page.tsx", parents.parentsGcsePage.hero.image, "/images/families/gcse-hero-bg.webp", "8billionideas and OxfordAQA International Qualifications logos."],
  ];
  for (const [page, image, src, alt] of heroImages) {
    assert.equal(image.src, src);
    assert.equal(image.alt, alt);
    assert.ok(statSync(new URL(`../public${image.src}`, import.meta.url)).size < 400 * 1024, src);
    assert.ok(image.position.band && image.position.background, src);
    assert.match(read(page), /image=\{hero\.image\}/, page);
  }
  // The International GCSE hero (December 2026): the 8billionideas × OxfordAQA logos are in the image (flagged
  // for OxfordAQA's approval), shown whole beside the left-aligned text and zoomed in the mobile band; the old
  // photo is kept, and there's no logo row or centred layout in code.
  const gcseHero = parents.parentsGcsePage.hero.image;
  assert.deepEqual(gcseHero.graphic, { width: 1672, height: 941, zoomBand: true });
  assert.deepEqual(gcseHero.position, { band: "100% 50%", background: "100% 50%" });
  assert.match(read("src/content/families.ts"), /Co-branded lockup – confirm OxfordAQA approval before launch/);
  assert.ok(exists("public/images/parents/parents-gcse-hero.webp"));
  assert.ok(!exists("src/components/parents/ParentCobrandLockup.tsx"));
  assert.doesNotMatch(read("src/app/families/international-gcse/page.tsx"), /lockup|centred/);
  // The Online Academy hero's illustration (December 2026): decorative, shown whole beside the text from
  // 1024px, cropped from the right in the band below.
  const oaHero = parents.parentsOnlineAcademyPage.hero.image;
  assert.equal(oaHero.src, "/images/families/online-academy-hero.webp");
  assert.equal(oaHero.alt, "");
  assert.deepEqual(oaHero.graphic, { width: 1672, height: 941 });
  assert.deepEqual(oaHero.position, { band: "100% 50%", background: "100% 50%" });
  assert.ok(statSync(new URL(`../public${oaHero.src}`, import.meta.url)).size < 400 * 1024);
  const hero = read("src/components/parents/ParentPageHero.tsx");
  assert.match(hero, /aria-hidden=\{image\.alt \? undefined : true\}[\s\S]*lg:w-\[min\(var\(--hero-w\),calc\(200vw-1256px\)\)\]/);
  assert.doesNotMatch(hero, /radial-gradient/);
  // The product pages' closing band (voice review, December 2026): an italic payoff, no full stop, and a
  // line that says what happens next.
  assert.equal(`${parents.parentEnquiryBand.headingStart} ${parents.parentEnquiryBand.headingItalic}`, "Not sure which route is right? We’ll help you choose");
  assert.equal(
    parents.parentEnquiryBand.text,
    "Tell us a little about your child and where you’re based. We’ll arrange a call to talk through the options and recommend the right route – there’s no need to choose one first."
  );
  assert.equal(parents.parentEnquiryBand.heading, undefined);
  assert.match(read("src/components/parents/ParentEnquiryBand.tsx"), /headingStart = parentEnquiryBand\.headingStart,\s*headingItalic = parentEnquiryBand\.headingItalic,/);
});

test("parent colour: the Families palette in one theme block, the schools side green", () => {
  const css = read("src/app/globals.css");
  const block = css.slice(css.indexOf('html:has([data-theme="parents"])'));
  assert.match(block, /--color-accent: var\(--families-violet\);/);
  assert.match(block, /--color-on-accent: #ffffff;/);
  assert.match(block, /--color-accent-on-dark: var\(--families-violet-on-navy\);/);
  // The logo's dots are the logo green on both sides (Cam, December 2026): the families block doesn't
  // override --color-logo-dots.
  const active = css.slice(css.indexOf('html:has([data-theme="parents"]) {'));
  assert.doesNotMatch(active.slice(0, active.indexOf("}")), /--color-logo-dots:/);
  assert.match(css, /--color-logo-dots: #26c794;/);
  assert.match(read("src/components/layout/Logo.tsx"), /className="fill-logo-dots"/);
  assert.doesNotMatch(read("src/components/layout/Logo.tsx"), /fill="#26C794"/);
  // The schools defaults.
  assert.match(css, /--color-accent: #21d199;[\s\S]*--color-on-accent: #16213d;[\s\S]*--color-accent-on-dark: #21d199;/);
  assert.match(read("src/app/families/layout.tsx"), /data-theme="parents"/);
  assert.match(read("src/components/ui/Button.tsx"), /bg-action text-on-action/);
  // The switch is two text links (no pills, Cam, December 2026): the current side white with a 2px on-dark accent line.
  assert.match(read("src/components/layout/AudienceSwitch.tsx"), /side\.active \? "font-medium text-white" : "text-white\/70 hover:text-white"/);
  assert.match(read("src/components/layout/AudienceSwitch.tsx"), /side\.active \? "after:bg-accent-on-dark" : "after:bg-transparent group-hover:after:bg-white\/30"/);
  assert.match(read("src/components/layout/AudienceSwitch.tsx"), /gap-6 p-0 text-\[14px\]/);
  assert.match(read("src/components/layout/AudienceSwitch.tsx"), /flex h-10 items-center[^"]*duration-150[^"]*focus-visible:outline-none/);
  assert.match(read("src/components/layout/AudienceSwitch.tsx"), /group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-ink/);
  assert.doesNotMatch(read("src/components/layout/AudienceSwitch.tsx"), /rounded-full|border-|bg-accent /);
  // No hard-coded greens on the parent side, except /families/contact's green eyebrow and heading (Cam,
  // December 2026); navy sections use the on-dark accent.
  for (const file of [...THREE_PAGES, ...PARENT_COMPONENTS].filter((file) => !file.endsWith("/FamiliesGetInTouch.tsx"))) assert.doesNotMatch(read(file), /#21d199|#0e7c5a|#26c794/i, file);
  assert.match(read("src/components/parents/ParentSectionHeading.tsx"), /dark \? "text-accent-on-dark" : "text-accent"/);
});

test("eight learning areas: the logo's dots on /families, tiles that open a panel on /families/online-academy", () => {
  const areas = parents.parentLearningAreas;
  assert.equal(areas.eyebrow, "WHAT YOUR CHILD CAN EXPLORE");
  assert.equal(`${areas.headingStart} ${areas.headingItalic}`, "Eight learning areas to explore");
  assert.equal(areas.headingItalic, "to explore");
  assert.equal(
    areas.lead,
    "Through the Online Academy, your child explores eight learning areas, each building skills they’ll use for life."
  );
  assert.deepEqual(areas.areas.map((area) => area.name), [
    "Entrepreneurship",
    "Leadership",
    "Wellbeing",
    "Performance",
    "Careers",
    "Financial Literacy",
    "Sustainability",
    "Technology",
  ]);
  // No "Coming soon" tags and no linking line.
  assert.doesNotMatch(JSON.stringify(areas), /Coming soon|comingSoon|Every area builds/);
  // Each area's skills are among the eight skills.
  const skills = parents.parentSkills.skills.map((skill) => skill.title);
  for (const area of areas.areas) {
    assert.ok(area.detail && area.skills.length >= 2, area.name);
    for (const skill of area.skills) assert.ok(skills.includes(skill), `${area.name}: ${skill}`);
  }
  assert.equal(areas.areas[3].detail, "Focus, routines, sleep and nutrition – the habits behind doing their best.");
  assert.deepEqual(areas.areas[1].skills, ["Communication", "Collaboration", "Decision-making"]);
  // The homepage has the logo's dots beside a panel; the Online Academy page has the tiles.
  assert.match(read("src/app/families/page.tsx"), /<ParentLearningAreas tone="mint" variant="dots" heading=\{learningAreas\} link=\{learningAreas\.link\} \/>/);
  assert.match(read("src/app/families/online-academy/page.tsx"), /<ParentLearningAreas tone="paper" variant="tiles" id="learning-areas" \/>/);
  assert.ok(!exists("src/components/parents/ParentLearningAreaWheel.tsx"));
  const dots = read("src/components/parents/ParentLearningAreaDots.tsx");
  // The logo mark's arrangement: two on top, four across the middle, two below on the right.
  assert.match(dots, /\[60, 18\],\s*\[148, 18\],\s*\[18, 62\],\s*\[60, 62\],\s*\[104, 62\],\s*\[148, 62\],\s*\[104, 106\],\s*\[148, 106\]/);
  for (const pattern of [/role="tablist"/, /role="tab"/, /role="tabpanel"/, /aria-label=\{a\.name\}/, /onFocus=\{\(\) => setSelected\(i\)\}/, /pointerType === "mouse"/, /ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1/, /motion-reduce:transition-none/, /useState\(0\)/]) {
    assert.match(dots, pattern);
  }
  const tiles = read("src/components/parents/ParentLearningAreaTiles.tsx");
  assert.match(tiles, /role="tablist"/);
  assert.match(tiles, /aria-selected=\{active\}/);
  assert.match(tiles, /grid-cols-2 gap-3 md:grid-cols-4/);
  assert.match(tiles, /useState\(0\)/);
});

test("/families (rebuilt December 2026): hero, approach, for your family, learning options, learning areas, why us, FAQs, closing", () => {
  const { hero, approach, forFamilies, options, learningAreas, whyUs, faq, closing } = parents.parentsHome;
  assert.equal(hero.eyebrow, "FOR FAMILIES");
  // 01 Hero: "for life" in italic, the full stop upright.
  assert.equal(`${hero.headingStart} ${hero.headingItalic}${hero.headingEnd}`, "An education that prepares your child for life.");
  assert.equal(
    hero.lead,
    "We help your child build the skills, belief and values to thrive – through our Online Academy and the OxfordAQA International GCSE Global Skills Projects, wherever you live."
  );
  assert.deepEqual(hero.primaryCta, { label: "Explore learning options", href: "#learning-options" });
  assert.deepEqual(hero.secondaryCta, { label: "Discover 8billionideas", href: "/families/about" });
  const home = read("src/app/families/page.tsx");
  assert.match(home, /primary=\{hero\.primaryCta\}/);
  assert.match(home, /headingEnd=\{hero\.headingEnd\}/);
  // 02 Our mission (from /about, word for word) in the slim two-column section, with a paragraph under it.
  assert.equal(parents.parentsHome.trust, undefined);
  assert.match(home, /\{aboutMission\.headingStart\} \{aboutMission\.headingItalic\}\{" "\}\s*<em className="text-accent">\{missionEnd\}<\/em>\./);
  assert.match(home, /const missionEnd = aboutMission\.headingEnd\.replace\(\/\\\.\$\/, ""\);/);
  assert.match(home, /<section className="bg-paper py-content" aria-labelledby="our-mission">\s*<Container>\s*<div className="grid grid-cols-1 gap-eyebrow md:grid-cols-4 md:gap-8">/);
  assert.match(home, /className="max-w-\[720px\] border-l-2 border-accent pl-5 text-balance text-\[22px\] font-light [^"]*md:text-\[28px\]"/);
  const aboutCopy = read("src/content/about.ts");
  for (const part of ['headingStart: "Give every student on the planet the"', 'headingItalic: "skills, belief and values"', 'headingEnd: "to change the world."']) {
    assert.ok(aboutCopy.includes(part), part);
  }
  assert.equal(
    approach,
    "We believe developing the right skills, belief and values matters just as much as academic knowledge. Our learning is practical and project-based, helping young people build confidence and the skills they’ll use for life."
  );
  const mission = home.slice(home.indexOf("{/* 02 "), home.indexOf("{/* 03 "));
  // The rule beside the statement is the only border: no box, no dividers, no logo, not centred.
  assert.deepEqual(mission.match(/border-[\w-]+/g), ["border-l-2", "border-accent"]);
  assert.doesNotMatch(mission, /rounded|shadow|border-[ytb]\b|LogoMark|text-center|mx-auto/);
  assert.match(mission, /\{approach\}/);
  // 03 Learning that works for your family: four compact cards, 2×2.
  assert.equal(forFamilies.eyebrow, "WHY FAMILIES COME TO US");
  assert.equal(`${forFamilies.headingStart} ${forFamilies.headingItalic}`, "Learning that works for your family");
  assert.deepEqual(
    forFamilies.cards.map((card) => [card.title, card.text]),
    [
      ["Home education", "A structured, skills-based programme that complements learning at home."],
      ["Learning alongside school", "Extra learning that builds practical skills alongside your child’s school studies."],
      ["International families", "Learning that moves with you, wherever you live in the world."],
      ["Skills for the future", "Confidence, creativity and real-world skills that prepare your child for what’s next."],
    ]
  );
  // The asymmetric card grid: each card's image slot (or a placeholder), its one link or button and where
  // it goes; International families opens the enquiry pop-up with "Not sure yet".
  assert.match(home, /<ParentFamilyCards cards=\{forFamilies\.cards\} \/>/);
  assert.deepEqual(
    forFamilies.cards.map((card) => [card.title, card.href ?? `enquire:${card.enquire}`, card.image?.src ?? null]),
    [
      ["Home education", "/families/online-academy", "/images/families/family-learning-1-home.webp"],
      ["Learning alongside school", "/families/international-gcse", "/images/families/family-learning-2-school.webp"],
      ["International families", "enquire:not-sure", "/images/families/family-learning-3-travel.webp"],
      ["Skills for the future", "/families/online-academy", "/images/families/family-learning-4-projects.webp"],
    ]
  );
  for (const card of forFamilies.cards) {
    assert.ok(card.ariaLabel.startsWith(`${card.title} – `), card.title);
    if (card.image) assert.ok(exists(`public${card.image.src}`) && card.image.alt && card.image.position, card.title);
  }
  const familyCards = read("src/components/parents/ParentFamilyCards.tsx");
  for (const pattern of [
    /md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-5/,
    /lg:col-span-3 lg:flex-row/,
    /aspect-\[3\/2\]/,
    /lg:w-\[60%\]/,
    /object-cover/,
    /lg:col-span-2/,
    /hover:-translate-y-\[3px\] hover:border-accent/,
    /group-hover\/card:scale-\[1\.03\]/,
    /motion-reduce:hover:translate-y-0/,
    /after:absolute after:inset-0/,
    /aria-label=\{card\.ariaLabel\}/,
    /openEnquiry\(event\.currentTarget, card\.enquire\)/,
    /bg-accent\/\[0\.09\]/,
  ]) {
    assert.match(familyCards, pattern);
  }
  // 04 Learning options: the GCSE first, then the Online Academy; the hero's button jumps here.
  assert.equal(options.id, "learning-options");
  assert.match(home, /id=\{options\.id\} className="scroll-mt-20/);
  assert.equal(options.eyebrow, "LEARNING OPTIONS");
  assert.equal(`${options.headingStart} ${options.headingItalic}`, "Two ways to learn with us");
  assert.equal(options.text, "A recognised qualification, or flexible online learning across eight learning areas.");
  assert.deepEqual(
    options.products.map((p) => [p.title, p.points, p.cta.label, p.cta.href]),
    [
      ["The International GCSE", ["Two practical projects", "Awarded by OxfordAQA", "Studied from home"], "Explore the International GCSE", "/families/international-gcse"],
      ["The Online Academy", ["Eight learning areas", "Learn from home", "A pathway to the International GCSE"], "Explore the Online Academy", "/families/online-academy"],
    ]
  );
  assert.equal(options.products[0].text, "A skills-based, project-led qualification developed and awarded by OxfordAQA. Your child can study it from home, even if their school doesn’t offer it.");
  assert.equal(options.products[1].text, "Flexible online learning for ages 5 to 18, helping your child build confidence, creativity and real-world skills.");
  // The pathway cards: each its own mark, the GCSE's assessment breakdown, the button the card's one link.
  assert.deepEqual(options.products.map((p) => [p.id, p.label]), [["international-gcse", "Awarded by OxfordAQA"], ["online-academy", null]]);
  assert.match(home, /<ParentPathwayCards \/>/);
  const pathways = read("src/components/parents/ParentPathwayCards.tsx");
  for (const pattern of [
    /group\/card relative flex flex-col overflow-hidden rounded-xl border border-ink\/10 bg-white/,
    /hover:-translate-y-1 hover:border-accent/,
    /has-\[a:focus-visible\]:border-accent/,
    /motion-reduce:hover:translate-y-0/,
    /after:absolute after:inset-0 after:content-\[''\]/,
    /const \{ headingStart, headingItalic \} = parentsGcsePage\.assessed;/,
    /<ParentAssessmentBar className="mt-3\.5" \/>/,
  ]) {
    assert.match(pathways, pattern);
  }
  // The assessment bar (Cam, December 2026; shared with the GCSE page): labels always shown above their
  // segments, violet and logo green.
  const assessmentBar = read("src/components/parents/ParentAssessmentBar.tsx");
  for (const pattern of [
    /\{part\.label\} <span className="whitespace-nowrap font-medium text-ink">\{part\.weighting\}%<\/span>/,
    /style=\{\{ flexBasis: `\$\{part\.weighting\}%` \}\}/,
    /i === 0 \? "bg-accent" : "bg-logo-dots"/,
  ]) {
    assert.match(assessmentBar, pattern);
  }
  assert.doesNotMatch(pathways, /group\/seg|tabIndex|sm:hidden/);
  assert.deepEqual(parents.parentsGcsePage.assessed.parts.map((part) => part.label), ["Individual project", "Group project"]);
  // One link per card: no other <a> or Link in the card.
  assert.doesNotMatch(pathways, /<a\b|<Link\b/);
  assert.deepEqual(parents.parentsGcsePage.assessed.parts.map((part) => [part.title, part.weighting]), [["Individual project", 60], ["Group sustainability action project", 40]]);
  // 05 The learning areas, with this page's heading, lead and a link to the Online Academy.
  assert.equal(`${learningAreas.headingStart} ${learningAreas.headingItalic}`, "Eight areas. A lifetime of possibilities.");
  assert.equal(learningAreas.lead, "Your child explores eight learning areas, building the skills they’ll use at school, at work and in life.");
  assert.deepEqual(learningAreas.link, { label: "See how the Online Academy works", href: "/families/online-academy" });
  // 06 Why families choose 8billionideas: approved figures only; no testimonials (a commented-out slot).
  assert.equal(whyUs.eyebrow, "WHY 8BILLIONIDEAS");
  assert.equal(`${whyUs.headingStart} ${whyUs.headingItalic}`, "Why families choose 8billionideas");
  // The approved big stat numbers, static (the count-up was removed, December 2026); OxfordAQA set apart
  // with its white logo.
  assert.deepEqual(whyUs.stats, [
    { figure: "350+", text: "schools have partnered with us" },
    { figure: "1 million+", text: "students have learned with us" },
  ]);
  assert.deepEqual(whyUs.partner, { title: "OxfordAQA’s teaching and learning partner", text: "for Global Skills Projects" });
  assert.match(home, /\{stat\.figure\}\s*<\/span>/);
  assert.doesNotMatch(home, /ParentCountUp/);
  assert.ok(!exists("src/components/parents/ParentCountUp.tsx"));
  assert.match(home, /<OxfordAqaLogo width=\{150\} variant="dark" \/>/);
  assert.match(home, /lg:border-l/);
  // The FAQs' soft rows, on this page only.
  assert.match(home, /rows="soft"/);
  const faqCode = read("src/components/sections/Faq.tsx");
  assert.match(faqCode, /aria-expanded=\{open\}/);
  assert.match(faqCode, /transition-\[grid-template-rows,visibility\]/);
  assert.match(faqCode, /rotate-45/);
  assert.doesNotMatch(code("src/app/families/page.tsx"), /blockquote|testimonial/i);
  assert.match(home, /Testimonial slot, for later/);
  // 07 FAQs.
  assert.deepEqual(faq.items.map((item) => item.question), [
    "Who is 8billionideas?",
    "Do I need to choose a course before enquiring?",
    "What ages do you cover?",
    "Can my child learn alongside school?",
    "Can we join from anywhere in the world?",
    "How much does it cost?",
    "What happens after I enquire?",
  ]);
  assert.equal(faq.items[0].paragraphs[0], "We’re a global education company helping young people build the skills, belief and values to thrive. We’ve partnered with more than 350 schools and reached more than 1 million students.");
  assert.equal(faq.items[5].paragraphs[0], "Fees depend on your child’s route – we’ll talk you through them on a call.");
  assert.equal(faq.items[6].paragraphs[0], "A member of our team will be in touch to arrange a call, talk through your child’s options and recommend the right route.");
  // 08 The closing call to action: "Not sure yet" chosen in the enquiry form.
  assert.equal(`${closing.headingStart} ${closing.headingItalic}`, "Let’s find the right path for your child");
  assert.equal(closing.text, "Tell us a little about your child and where you’re based, and a member of our team will be in touch.");
  assert.equal(closing.cta, "Find the right path");
  assert.equal(closing.interest, "not-sure");
  assert.match(home, /interest=\{closing\.interest\}/);
  assert.match(read("src/components/parents/EnquireButton.tsx"), /openEnquiry\(returnFocusTo \? returnFocusTo\(\) : trigger, interest\)/);
  assert.match(read("src/components/parents/ParentEnquiryProvider.tsx"), /setPage\(interest \? \{ \.\.\.page, interest \} : page\)/);
  // The order, and what's gone: the GCSE band, the Online Academy section and the flip cards.
  sectionOrder("src/app/families/page.tsx", ["<ParentPageHero", "aboutMission.eyebrow", "forFamilies.cards", "<ParentPathwayCards", "<ParentLearningAreas", "whyUs.stats.map", "<Faq", "<ParentEnquiryBand"]);
  assert.doesNotMatch(home, /<ParentSkills|gcse\.facts|onlineAcademy/);
  assert.equal(parents.parentsHome.gcse, undefined);
  assert.equal(parents.parentsHome.onlineAcademy, undefined);
  // The flip cards stay on the Online Academy page.
  assert.match(read("src/app/families/online-academy/page.tsx"), /<ParentSkills/);
  const skills = parents.parentSkills;
  assert.equal(`${skills.headingStart} ${skills.headingItalic}`, "Eight skills your child will build");
  assert.equal(skills.noticeLabel, "You’ll notice it when…");
  const card = read("src/components/parents/ParentSkillCard.tsx");
  assert.match(card, /aria-pressed=\{flipped\}/);
  assert.match(card, /col-start-1 row-start-1/);
  assert.match(card, /motion-reduce:/);
});

test("/families/international-gcse: studying from home first, why it matters with its image, the projects, theme tabs, the assessment bar", () => {
  const page = parents.parentsGcsePage;
  assert.equal(`${page.hero.headingStart} ${page.hero.headingItalic}`, "The International GCSE your child can take from home");
  assert.equal(page.hero.secondaryCta.href, "#how-the-qualification-works");
  assert.match(read("src/app/families/international-gcse/page.tsx"), /id=\{qualification\.id\}/);
  // Why it matters (redesigned December 2026, DRAFT): the facts and six cards word for word, the
  // unconfirmed claims flagged.
  assert.equal(page.why.eyebrow, "WHY THE INTERNATIONAL GCSE");
  assert.equal(`${page.why.headingStart} ${page.why.headingItalic}`, "Why it matters for your child");
  // Voice review (December 2026): the facts don't repeat cards 01–03, and card 06 no longer repeats
  // "Studying from home"; still six cards.
  assert.deepEqual(page.why.facts, ["First taught in September 2026", "No exams – assessed through project work", "Fits alongside your child’s other studies"]);
  assert.deepEqual(page.why.cards.map((card) => card.title), ["Internationally recognised", "A new kind of GCSE", "Real issues, real projects", "Skills that last", "A head start", "One project a year"]);
  assert.equal(page.why.cards[0].text, "An International GCSE, developed and awarded by OxfordAQA.");
  assert.equal(page.why.cards[1].text, "Designed around the skills young people need for the future.");
  assert.equal(page.why.cards[2].text, "Your child explores issues that matter to them through two practical projects.");
  assert.equal(page.why.cards[4].text, "Students can start from 13–14, building confidence early, with a clear route on to A-levels and the International EPQ.");
  assert.equal(page.why.cards[5].text, "Two years, with an individual project first and a group project in the second.");
  for (const fact of page.why.facts) {
    for (const card of page.why.cards.slice(0, 3)) assert.ok(!card.text.includes(fact) && !card.title.includes(fact), fact);
  }
  assert.ok(page.why.cards.every((card) => !/virtual school/.test(card.text)));
  // The first mention of the qualification: its full name (voice review).
  assert.match(page.hero.lead, /^The OxfordAQA International GCSE Global Skills Projects: /);
  assert.deepEqual(page.qualification.projects.map((project) => project.label), ["FIRST YEAR", "SECOND YEAR"]);
  // The 60/40 bar was tried in card 03 and removed (cramped, December 2026).
  assert.ok(page.why.cards.every((card) => !("breakdown" in card)));
  // The topics are the individual project's.
  assert.equal(`${page.topics.headingStart} ${page.topics.headingItalic}`, "Topics your child can explore in their individual project");
  assert.equal(page.topics.lead, "In the individual project (60% of the qualification), your child chooses a topic that matters to them. Here are some of the areas they can explore.");
  assert.equal(page.assessed.parts[0].weighting, 60);
  const familiesSource = read("src/content/families.ts");
  for (const flag of [/"INTERNATIONALLY RECOGNISED" TO CONFIRM WITH OXFORDAQA/, /INTERNATIONAL EPQ TO CONFIRM BEFORE LAUNCH/]) {
    assert.match(familiesSource, flag);
  }
  // /qualifications' approved wording, word for word except the subject: "your child" for "students"
  // (voice review, December 2026). Each pair: /qualifications' line, then the families line.
  const qualifications = read("src/content/gcse.ts").replace(/'/g, "’");
  const subjectOnly = [
    [
      "Students choose a topic that interests them and develop their own research question to investigate.",
      page.qualification.projects[0].text,
      "Your child chooses a topic that interests them and develops their own research question to investigate.",
    ],
    [
      "Students work together on a student-led sustainability project, identifying a challenge that matters to them and developing solutions collaboratively.",
      page.qualification.projects[1].text,
      "Your child works with others on a student-led sustainability project, identifying a challenge that matters to them and developing solutions collaboratively.",
    ],
    [
      "Students explore real-world topics, research their ideas, work independently and collaboratively, and demonstrate what they’ve learned through practical work.",
      page.assessed.text.split(". ")[1],
      "Your child explores real-world topics, researches their ideas, works independently and collaboratively, and demonstrates what they’ve learned through practical work.",
    ],
    [
      "Students are assessed through their project work, giving them the opportunity to demonstrate their learning in a different way.",
      page.assessed.noExam.text,
      "Your child is assessed through their project work, giving them the opportunity to demonstrate their learning in a different way.",
    ],
    [
      "Students choose a topic to investigate, carry out research and develop an individual project that demonstrates their understanding, ideas and ability to work independently.",
      page.assessed.parts[0].text,
      "Your child chooses a topic to investigate, carries out research and develops an individual project that demonstrates their understanding, ideas and ability to work independently.",
    ],
    [
      "Students work together to explore a sustainability issue, plan a response and put their ideas into action through a collaborative project.",
      page.assessed.parts[1].text,
      "Your child works with others to explore a sustainability issue, plan a response and put their ideas into action through a collaborative project.",
    ],
  ];
  for (const [approved, actual, expected] of subjectOnly) {
    assert.ok(qualifications.includes(approved), approved);
    assert.equal(actual, expected);
  }
  assert.ok(qualifications.includes(page.assessed.text.split(". ")[0]));
  // Each project card: three or four short points.
  for (const project of page.qualification.projects) assert.ok(project.points.length >= 3 && project.points.length <= 4);
  // One bar split by the actual weightings (60/40), each part described underneath in /qualifications' words.
  assert.deepEqual(page.assessed.parts.map((part) => part.weighting), [60, 40]);
  assert.ok(qualifications.includes(`weighting: "${page.assessed.parts[0].weighting}%"`));
  const gcsePage = read("src/app/families/international-gcse/page.tsx");
  assert.match(gcsePage, /role="img"/);
  // The themes: tabs (/qualifications' names and example research questions), the first selected.
  assert.match(gcsePage, /<ParentThemeTabs/);
  assert.match(gcsePage, /gcse\.projectThemes\.pillars/);
  const tabs = read("src/components/parents/ParentThemeTabs.tsx");
  for (const pattern of [/role="tablist"/, /role="tab"/, /role="tabpanel"/, /aria-selected=\{active\}/, /ArrowDown/, /ArrowRight/, /useState\(0\)/, /overflow-x-auto/, /md:border-l-2/]) {
    assert.match(tabs, pattern);
  }
  assert.ok(!exists("src/components/parents/ParentThemeCards.tsx"));
  // The order, top to bottom (the FAQs shown again, December 2026).
  sectionOrder("src/app/families/international-gcse/page.tsx", [
    "<ParentPageHero",
    "fromHome.headingStart",
    "<ParentWhyMatters",
    "qualification.headingStart",
    "<ParentThemeTabs",
    "assessed.headingStart",
    // The FAQs, then the closing band as the last section (swapped back, Cam, December 2026).
    "<Faq",
    "<ParentEnquiryBand",
  ]);
  // The topics panel is as tall as its content, top-aligned with the list.
  assert.match(read("src/components/parents/ParentThemeTabs.tsx"), /className="self-start rounded-xl/);
  assert.equal(
    page.fromHome.text,
    "Your child doesn’t need to attend a school that offers the Global Skills Projects to study for the qualification. Through 8billionideas, they can take it online with one of our virtual school partners – online schools we work with."
  );
  // Given room (December 2026): the standard section spacing and three points beside the key message.
  assert.deepEqual(page.fromHome.points.map((point) => point.title), [
    "Studied from home",
    "Supported by a virtual school partner",
    "The same qualification",
  ]);
  // Rebuilt from the section mock-up (December 2026): numbered step cards with a dashed connector, the
  // pill underneath, then the photo with its frosted label beside the accordion; both fade up on scroll.
  assert.match(gcsePage, /<section className="bg-paper py-section">/);
  assert.match(gcsePage, /\{fromHome\.points\.map/);
  assert.match(gcsePage, /<ol className="relative/);
  assert.match(gcsePage, /repeating-linear-gradient\(90deg,var\(--color-accent\)/);
  assert.match(gcsePage, /group-hover\/step:bg-accent group-hover\/step:text-white/);
  // The pill under the three steps was removed (Cam, December 2026).
  assert.equal(page.fromHome.badge, undefined);
  assert.doesNotMatch(gcsePage, /fromHome\.badge/);
  assert.match(gcsePage, /<ParentWhyMatters \/>/);
  assert.match(gcsePage, /<ParentReveal/);
  assert.ok(!exists("src/components/parents/ParentWhyAccordion.tsx"));
  const whyMatters = read("src/components/parents/ParentWhyMatters.tsx");
  for (const pattern of [
    /lg:grid-cols-\[2fr_3fr\]/,
    /lg:sticky lg:top-24/,
    /<EnquireButton interest="international-gcse"/,
    /<ol className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2/,
    /hover:-translate-y-1 hover:border-accent/,
    /motion-reduce:transition-none motion-reduce:hover:translate-y-0/,
    /<ParentReveal key=\{card\.title\} as="li" delay=/,
  ]) {
    assert.match(whyMatters, pattern);
  }
  assert.doesNotMatch(whyMatters, /aria-expanded|next\/image|ParentAssessmentBar/);
  assert.match(read("src/components/parents/ParentReveal.tsx"), /prefers-reduced-motion: reduce/);
  assert.deepEqual(page.faq.items.map((item) => item.question), [
    "What ages is it for?",
    "Does my child’s school need to offer it?",
    "Can my child study from home?",
    "How long does it take?",
    "How is it assessed?",
    "Can my child take it alongside their other studies?",
    "Who awards the qualification?",
    "How much time does it take each week?",
    "How much does it cost?",
    "What happens after we enquire?",
    "How do we get started?",
  ]);
  const answer = (items, question) => items.find((item) => item.question === question).paragraphs[0];
  assert.equal(answer(page.faq.items, "How much does it cost?"), "Fees depend on your child’s route – we’ll talk you through them on a call.");
  assert.equal(answer(page.faq.items, "How is it assessed?"), "Through your child’s two projects – there are no exams.");
  assert.equal(
    answer(page.faq.items, "What happens after we enquire?"),
    answer(parents.parentsOnlineAcademyPage.faq.items, "What happens after we enquire?")
  );
});

test("/families/online-academy: who it's for, how learning works, eight skills, a route to a qualification, FAQs", () => {
  const page = parents.parentsOnlineAcademyPage;
  assert.equal(`${page.hero.headingStart} ${page.hero.headingItalic}`, "Online learning that fits around your family");
  assert.equal(page.hero.secondaryCta.href, "#how-learning-works");
  assert.equal(page.hero.image.src, "/images/families/online-academy-hero.webp");
  assert.match(read("src/app/families/online-academy/page.tsx"), /image=\{hero\.image\}/);
  // Who it's for (Cam, December 2026): "Is the Online Academy right for your child?", three facts and a
  // "Which sounds most like you?" picker of four options, each with its own answer and link.
  assert.equal(page.whoFor.eyebrow, "WHO IT’S FOR");
  assert.equal(`${page.whoFor.headingStart} ${page.whoFor.headingItalic}`, "Is the Online Academy right for your child?");
  assert.equal(page.whoFor.intro, "Families come to us for different reasons. Choose the one that sounds most like you.");
  assert.deepEqual(page.whoFor.facts, ["Ages 5 to 18", "Learn from anywhere in the world", "A route to the International GCSE"]);
  assert.equal(page.whoFor.pickerLabel, "WHICH SOUNDS MOST LIKE YOU?");
  assert.deepEqual(
    page.whoFor.options.map((option) => [option.icon, option.label, option.title, option.link.label, option.link.href ?? `enquire:${option.link.enquire}`]),
    [
      ["Globe", "We travel or are relocating", "Learning that moves with you", "Talk to us about your move", "enquire:online-academy"],
      ["Sparkles", "My child wants more than school offers", "Go beyond the classroom", "Explore the eight learning areas", "#learning-areas"],
      ["House", "We home-school", "Structure for learning at home", "See how learning works", "#how-learning-works"],
      ["GraduationCap", "We want a recognised qualification", "A route to the International GCSE", "Explore the International GCSE", "/families/international-gcse"],
    ],
  );
  assert.equal(page.whoFor.cards, undefined);
  assert.equal(page.howLearning.id, "how-learning-works");
  assert.deepEqual(page.howLearning.steps.map((step) => step.title), ["Online sessions", "Projects and challenges", "Support and feedback"]);
  for (const item of page.howLearning.steps) assert.equal(item.text.split(". ").length, 2, item.title);
  assert.equal(page.qualification.cta.href, "/families/international-gcse");
  // The progression timeline (DRAFT – confirm with the team): four stages, no closing line.
  assert.deepEqual(page.qualification.timeline.map((stage) => `${stage.ages} – ${stage.title}`), [
    "Ages 5–11 – Online Academy",
    "Ages 11–12 – Foundation course",
    "Ages 13–14 – International GCSE Global Skills Projects",
    "Ages 14–18 – Career and life skills",
  ]);
  assert.equal(page.qualification.timelineNote, undefined);
  // The staircase (Cam, December 2026): four toggle buttons rising left to right, the first active to
  // start, the GCSE stage the goal with its "Qualification" pill; two columns below 1024px.
  assert.deepEqual(page.qualification.timeline.map((stage) => stage.badge ?? null), [null, null, "Qualification", null]);
  const timeline = read("src/components/parents/ParentTimeline.tsx");
  for (const pattern of [
    /<button[\s\S]*aria-pressed=\{on\}/,
    /useState\(0\)/,
    /"lg:h-\[58%\]", "lg:h-\[70%\]", "lg:h-\[84%\]", "lg:h-full"/,
    /grid-cols-2[\s\S]*lg:h-\[530px\] xl:h-\[500px\] lg:grid-cols-4/,
    // Each stage's content at the top of its block (Cam, December 2026), the pill in the flow above the ages.
    /flex-col justify-start/,
    /text-\[13px\] uppercase/,
    /sm:text-\[25px\] lg:text-\[23px\] lg:leading-\[1\.15\] xl:text-\[25px\]/,
    /text-\[15\.5px\]/,
    /lg:max-h-0 lg:opacity-0/,
    /focus-visible:outline-2/,
    /motion-reduce:transition-none/,
  ]) {
    assert.match(timeline, pattern);
  }
  assert.doesNotMatch(timeline, /role="tab/);
  assert.doesNotMatch(timeline, /justify-end|lg:absolute/);
  // Who it's for: the "Why it matters" layout (40/60 from 1024px) and the picker – tabs (a 2×2 grid
  // below 1024px, a list from 1024px), arrow keys, the first selected, every answer in one grid cell (no
  // jump), a fade that stops with reduced motion; the bento grid and plum feature card are gone. How
  // learning works: outlined numerals and a rail that draws on hover or focus within.
  const oaPage = read("src/app/families/online-academy/page.tsx");
  assert.match(oaPage, /<ParentWhoFor \/>/);
  assert.doesNotMatch(oaPage, /row-span-2|col-span-2|whoFor\.cards|WHO_ICONS/);
  assert.match(oaPage, /<ParentLearningAreas tone="paper" variant="tiles" id="learning-areas" \/>/);
  const whoFor = read("src/components/parents/ParentWhoFor.tsx");
  assert.match(whoFor, /lg:grid-cols-\[2fr_3fr\]/);
  assert.match(whoFor, /<EnquireButton interest="online-academy"/);
  assert.match(whoFor, /<Check /);
  const picker = read("src/components/parents/ParentWhoForPicker.tsx");
  for (const pattern of [
    /role="tablist"/,
    /role="tab"/,
    /role="tabpanel"/,
    /aria-selected=\{active\}/,
    /useState\(0\)/,
    /ArrowDown[\s\S]*ArrowUp[\s\S]*Home[\s\S]*End/,
    /grid-cols-2[^"]*lg:grid-cols-1/,
    /border-accent bg-accent\/\[0\.06\]/,
    /hover:border-accent/,
    /\[grid-area:1\/1\]/,
    /invisible opacity-0"/,
    /visible opacity-100 transition-opacity duration-300 ease-out motion-reduce:transition-none/,
    /motion-reduce:transition-none/,
    /openEnquiry\(event\.currentTarget, link\.enquire\)/,
  ]) {
    assert.match(picker, pattern);
  }
  assert.match(oaPage, /<ParentSteps steps=\{howLearning\.steps\} \/>/);
  const steps = read("src/components/parents/ParentSteps.tsx");
  assert.match(steps, /text-\[88px\] font-light leading-none text-transparent/);
  assert.match(steps, /group-focus-within:w-full group-hover:w-full/);
  assert.deepEqual(page.faq.items.map((item) => item.question), [
    "What ages is it for?",
    "What will my child learn?",
    "Can we join from anywhere in the world?",
    "How much time does it take each week?",
    "Can it lead to a qualification?",
    "What does my child need?",
    "How much does it cost?",
    "What happens after we enquire?",
    "How do we get started?",
  ]);
  sectionOrder("src/app/families/online-academy/page.tsx", ["<ParentPageHero", "<ParentWhoFor", "howLearning.steps", "<ParentLearningAreas", "<ParentSkills", "<ParentTimeline", "qualification.cta", "<Faq", "<ParentEnquiryBand"]);
});

test("/families/contact: Get in touch with the address to copy; the enquiry form is off and every enquiry button goes there", () => {
  const page = parents.parentsContactPage;
  assert.equal(`${page.headingStart} ${page.headingItalic}`, "Get in touch");
  assert.equal(page.lead, "Have a question about our programmes, online learning or anything else? We’re here to help.");
  assert.deepEqual(page.benefits.map((benefit) => benefit.title), ["Friendly support", "Quick response", "Global education"]);
  assert.equal(page.photo.alt, "A smiling girl with headphones learning online at home");
  assert.ok(exists(`public${page.photo.src}`));
  assert.equal(siteConfig.FAMILIES_ENQUIRY_FORM_ENABLED, false);
  assert.equal(siteConfig.FAMILIES_CONTACT_HREF, "/families/contact");
  assert.equal(siteConfig.FAMILIES_EMAIL, "onlineacademy@8billionideas.com");
  // The buttons, the International families card and the picker's link all follow the switch.
  const button = read("src/components/parents/EnquireButton.tsx");
  assert.match(button, /if \(!FAMILIES_ENQUIRY_FORM_ENABLED\) \{\s*return \(\s*<Button href=\{FAMILIES_CONTACT_HREF\}/);
  assert.match(read("src/components/parents/ParentFamilyCards.tsx"), /card\.href \?\? \(FAMILIES_ENQUIRY_FORM_ENABLED \? undefined : FAMILIES_CONTACT_HREF\)/);
  assert.match(read("src/components/parents/ParentWhoForPicker.tsx"), /link\.href \?\? FAMILIES_CONTACT_HREF/);
  // The address is copied, never a mailto link, and never sent to GA. Phones don't download the photo.
  const pill = code("src/components/parents/FamiliesEmailPill.tsx");
  assert.match(pill, /trackEvent\("copy_email", \{ page: "families_contact" \}\)/);
  assert.match(pill, /role="status"/);
  const section = code("src/components/parents/FamiliesGetInTouch.tsx");
  assert.doesNotMatch(pill + section, /mailto|<a /);
  assert.match(section, /<source media="\(min-width: 769px\)" srcSet=\{photo\.src\}/);
  // The form comes back with the switch.
  const contact = read("src/app/families/contact/page.tsx");
  assert.match(contact, /if \(!FAMILIES_ENQUIRY_FORM_ENABLED\) return <FamiliesGetInTouch \/>;/);
  assert.match(contact, /<ParentEnquiryForm/);
  assert.match(contact, /enquire=\{false\}/);
  // The parent side's type matches the schools side (the heavier weights, larger eyebrows and 2px outlines
  // reverted, December 2026); only the colour differs, with the lighter violet on navy for contrast.
  const css = read("src/app/globals.css");
  assert.match(css, /html:has\(\[data-theme="parents"\]\) \.bg-ink \.text-accent \{\s*color: var\(--color-accent-on-dark\);\s*\}/);
  assert.doesNotMatch(css, /btn-outline|audience-pill-outline|font-weight: 500|font-weight: 600/);
  assert.doesNotMatch(read("src/components/ui/Button.tsx"), /btn-outline/);
  for (const file of PARENT_COMPONENTS) assert.doesNotMatch(read(file), /border-2 border-accent bg-white|ring-1 ring-accent|border-t-2/, file);
});

test("/families/about: its own page for parents, interim wording where a fact is unconfirmed, no visible [TO CONFIRM]", () => {
  const page = "src/app/families/about/page.tsx";
  const about = parents.parentsAboutPage;
  sectionOrder(page, ["<ParentPageHero", "story.paragraphs.map", "<MissionBand", "beliefs.cards", "whatWeDo.blocks.map", "{SHOW_FAMILIES_TEAM && (", "<ParentSteps", "<ParentEnquiryBand"]);
  // None of the schools /about page's content, testimonials or CTAs; /about has no families options.
  assert.doesNotMatch(code(page), /AboutContent|OurStorySection|TrustSection|WorkWithUsSection|Testimonial|DemoTrigger|quote/i);
  assert.doesNotMatch(code("src/components/about/AboutContent.tsx"), /families|showMission/);
  assert.match(read("src/components/about/AboutContent.tsx"), /<MissionBand \/>/);
  // The story: 120 words at most, the start year and place from /about, its parents' question word for word.
  const story = about.story.paragraphs.join(" ");
  assert.ok(story.split(/\s+/).length <= 120, String(story.split(/\s+/).length));
  const source = read("src/content/about-story.ts");
  for (const fact of ["It was 2021", "Surbiton", "a couple of entrepreneurship programmes", "it was the parents that really got us", "genuinely emotional about what their children had achieved", "“Why hasn’t anyone done this before?”", "across careers, wellbeing and beyond"]) {
    assert.ok(story.includes(fact), fact);
    assert.ok(source.includes(fact), `/about: ${fact}`);
  }
  assert.deepEqual(about.story.stats.map((stat) => stat.figure), ["350+", "1 million+"]);
  assert.equal(about.beliefs.cards.length, 3);
  // The interim wording (Cam, December 2026); the open questions are code comments only, on every parent page.
  assert.equal(
    about.whatWeDo.blocks[2].note,
    "Some parts of the Online Academy are delivered with our online school partners. We’ll explain exactly how it works for your child when we talk."
  );
  assert.equal(about.steps.lead, "We’ll be your first point of contact and guide you through every step.");
  assert.doesNotMatch(JSON.stringify(about), /accredited|trusted|our (school|teachers)\b|testimonial/i);
  assert.doesNotMatch(parentCopy(), /TO CONFIRM/i);
  for (const file of [...PARENT_PAGES, ...PARENT_COMPONENTS]) assert.doesNotMatch(code(file), /TO CONFIRM/i, file);
  // OxfordAQA's exact role, and the qualification's full name first.
  assert.equal(about.whatWeDo.blocks[1].title, "The OxfordAQA International GCSE Global Skills Projects");
  assert.match(about.whatWeDo.blocks[1].text, /OxfordAQA develops and awards the qualification, and 8billionideas is OxfordAQA’s teaching and learning partner for Global Skills Projects\./);
  assert.deepEqual(about.steps.items.map((step) => step.title), ["Tell us about your child", "We talk you through the options", "We help you choose the right route"]);
  // The photos: one config, all set (Cam's final set, December 2026), each with its own alt text; only the hero is preloaded.
  assert.deepEqual(Object.keys(parents.aboutImages), ["hero", "story", "beliefs", "learning", "internationalGcse", "onlineAcademy", "team"]);
  for (const [key, image] of Object.entries(parents.aboutImages)) {
    assert.ok(image.label && image.alt && image.position, key);
    assert.ok(image.src && !/^Placeholder/.test(image.alt), `${key}: has a photo, and alt describes it`);
    if (!image.awaitingConsent) assert.ok(exists(`public${image.src}`), `${key}: the file exists`);
  }
  assert.deepEqual(about.whatWeDo.blocks.map((block) => block.image), ["learning", "internationalGcse", "onlineAcademy"].map((key) => parents.aboutImages[key]));
  assert.equal(code(page).match(/\bpreload\b/g)?.length, 1);
  assert.deepEqual(code(page).match(/aspect-\[\d+\/\d+\]/g), ["aspect-[4/3]", "aspect-[4/3]", "aspect-[16/7]", "aspect-[3/2]", "aspect-[4/5]"]);
  // Hidden, and not indexed, until the copy is confirmed.
  assert.equal(parents.SHOW_FAMILIES_TEAM, false);
  assert.match(read(page), /pageMetadata\("\/families\/about", \{ index: false \}\)/);
});

test("camps are hidden: out of the parent nav, /families/camps is the 404, the code kept", async () => {
  const camps = await import("../src/content/camps.ts");
  assert.equal(camps.SHOW_PARENT_CAMPS, false);
  assert.match(read("src/app/families/camps/page.tsx"), /if \(!SHOW_PARENT_CAMPS\) notFound\(\);/);
  assert.ok(!nav.parentNavItems.some((item) => /camp/i.test(item.label + item.href)));
  assert.ok(read("src/components/camps/CampThemes.tsx").length > 0);
});

test("all parent copy is marked for sign-off", () => {
  const source = read("src/content/families.ts");
  assert.match(source.slice(0, 400), /DRAFT – to be signed off\. All of the copy below\./);
});

test("copy: typographic apostrophes, no em dashes", () => {
  assert.doesNotMatch(parentCopy(), /'/);
  for (const file of [...PARENT_PAGES, ...PARENT_COMPONENTS, "src/content/families.ts", "src/lib/parent-enquiry.ts", "src/lib/countries.ts"]) {
    assert.doesNotMatch(read(file), /—/, file);
  }
});

test("the section is Families: /families routes, no /parents links left", () => {
  assert.ok(existsSync(new URL("../src/app/families/page.tsx", import.meta.url)));
  assert.ok(!existsSync(new URL("../src/app/parents", import.meta.url)));
  // Every route string under src points at /families (the components folder and image paths keep "parents").
  const files = readdirSync(new URL("../src", import.meta.url), { recursive: true }).filter((f) => /\.(tsx?|css)$/.test(f));
  for (const file of files) {
    assert.doesNotMatch(read(`src/${file}`), /(?<![\w/@.\\-])\/parents(?![\w-])/, file);
  }
  for (const path of ["/families", "/families/international-gcse", "/families/online-academy", "/families/contact"]) {
    assert.match(read("src/app/sitemap.ts"), new RegExp(`"${path}"`));
  }
});

test("Families palette (option A): plum, violet and mint in one theme block; the schools side unchanged", () => {
  const css = read("src/app/globals.css");
  const start = css.indexOf('html:has([data-theme="parents"]) {');
  const block = css.slice(start, css.indexOf("}", start));
  for (const line of [
    "--families-plum: #2a1470;",
    "--families-navy: #0e1e4a;",
    "--families-violet: #5b3ef0;",
    "--families-mint: #7ce3b0;",
    "--families-mint-hover: color-mix(in srgb, var(--families-mint) 92%, black);",
    "--families-violet-on-dark: color-mix(in srgb, var(--families-violet) 50%, white);",
    "--color-ink: var(--families-navy);",
    "--color-dark: var(--families-plum);",
    "--color-accent: var(--families-violet);",
    "--color-on-accent: #ffffff;",
    "--color-accent-on-dark: var(--families-violet-on-dark);",
    "--color-action: var(--families-mint);",
    "--color-on-action: var(--families-plum);",
    "--color-action-hover: var(--families-mint-hover);",
    "--color-secondary: var(--families-violet);",
    "--color-switch: #ffffff;",
  ]) {
    assert.ok(block.includes(line), line);
  }
  // Plum for dark surfaces and headings; body text stays navy.
  assert.match(css, /html:has\(\[data-theme="parents"\]\) :is\(\.bg-ink, h1, h2, h3, h4, h5, h6\) \{\s*--color-ink: var\(--color-dark\);/);
  // The previous palette is kept, commented out, for a one-step restore.
  assert.match(css, /\/\* Previous palette[\s\S]*--families-violet: #6c4df6;[\s\S]*--families-schools-mint: #5ed3a5;[\s\S]*\*\//);
  // The schools palette and its button defaults in :root are as they were.
  for (const line of ["--color-ink: #16213d;", "--color-accent: #21d199;", "--color-brand: #6840fc;", "--color-action: var(--color-accent);", "--color-on-action: var(--color-on-accent);", "--color-action-hover: #ffffff;", "--color-on-action-hover: var(--color-ink);", "--color-secondary: var(--color-ink);"]) {
    assert.ok(css.includes(line), line);
  }
  // Buttons and the switch follow the tokens.
  const button = read("src/components/ui/Button.tsx");
  assert.match(button, /"border-transparent bg-action text-on-action"/);
  assert.match(button, /not-disabled:hover:bg-action-hover not-disabled:hover:text-on-action-hover/);
  assert.match(button, /outline: "border-secondary bg-transparent text-secondary/);
  // The switch no longer uses the switch tokens (text links since December 2026); they stay in globals.css, unused.
  assert.doesNotMatch(read("src/components/layout/AudienceSwitch.tsx"), /switch-hover|text-switch|border-switch/);
  // Mint is for actions only: no component names a colour (tone="mint" is the light accent tint).
  for (const file of [...PARENT_PAGES, ...PARENT_COMPONENTS]) assert.doesNotMatch(read(file), /families-mint|schools-mint|#7ce3b0|#5ed3a5|#16213d|#0e1e4a|#2a1470|#5b3ef0|#6840fc|#a996ff|rgba\(22, ?33, ?61/i, file);
  // The /families hero's two pills were removed (Cam, December 2026).
  assert.equal(parents.parentsHome.hero.tags, undefined);
  assert.doesNotMatch(read("src/app/families/page.tsx"), /tags=/);
  assert.doesNotMatch(read("src/components/parents/ParentPageHero.tsx"), /tags/);
  // The Online Academy pathway card's mark: the logo's own eight dots, solid logo green, no hover movement.
  const pathway = read("src/components/parents/ParentPathwayCards.tsx");
  assert.match(pathway, /import \{ DOTS as LOGO_DOTS \} from "@\/components\/layout\/Logo"/);
  assert.match(pathway, /LOGO_DOTS\.map\(\(d\) => \(\s*<path key=\{d\} d=\{d\} className="fill-logo-dots" \/>/);
  assert.doesNotMatch(pathway, /--dx|--dy|opacity: dot/);
});

test("unknown /families addresses get the families 404", () => {
  assert.match(read("src/app/families/[...slug]/page.tsx"), /notFound\(\)/);
  const links = [...read("src/app/families/not-found.tsx").matchAll(/href: "([^"]+)"/g)].map((m) => m[1]);
  assert.equal(links.length, 5);
  for (const href of links) assert.ok(href in PAGE_META && href.startsWith("/families"), href);
});
