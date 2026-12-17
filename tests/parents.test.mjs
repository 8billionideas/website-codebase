// The parent-facing side: the homepage, the International GCSE and Online Academy pages, the contact
// page, the shared enquiry pop-up and its HubSpot payload, the country list, the parent nav and
// switch, SEO, and the content rules (no partner names, prices or unconfirmed claims).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import * as parents from "../src/content/parents.ts";
import * as nav from "../src/content/nav.ts";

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
  "src/app/parents/page.tsx",
  "src/app/parents/international-gcse/page.tsx",
  "src/app/parents/online-academy/page.tsx",
  "src/app/parents/contact/page.tsx",
];
const PARENT_COMPONENTS = [
  "src/components/parents/ParentPageHero.tsx",
  "src/components/parents/ParentEnquiryBand.tsx",
  "src/components/parents/ParentEnquiryForm.tsx",
  "src/components/parents/ParentEnquiryModal.tsx",
  "src/components/parents/ParentEnquiryProvider.tsx",
  "src/components/parents/EnquireButton.tsx",
  "src/components/parents/CountryCombobox.tsx",
];
const parentCopy = () => JSON.stringify(parents) + parents.parentEnquiry.success("Sam");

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

test("parent navigation: four links, Enquire now on the right and in the mobile menu, the switch kept", () => {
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
  assert.match(navbar, /<AudienceSwitch parents=\{parents\} \/>/);
  assert.match(navbar, /const items = parents \? parentNavItems : navItems;/);
  assert.match(navbar, /href=\{parents \? "\/parents" : "\/"\}/);
  assert.match(navbar, /\{parents && <EnquireButton \/>\}/);
  assert.match(navbar, /<EnquireButton\s+className="w-full"\s+onBeforeOpen=\{closeMobile\}\s+returnFocusTo=\{\(\) => menuToggleRef\.current\}/);
  // Login and Request a demo stay schools-only.
  assert.equal(navbar.match(/\{!parents && \(/g)?.length, 2);
  assert.equal(parents.ENQUIRE_NOW, "Enquire now");
});

test("one shared enquiry pop-up: the root layout's provider, loaded on first use, a fresh form each time", () => {
  const layout = read("src/app/layout.tsx");
  assert.match(layout, /<ParentEnquiryProvider>[\s\S]*<Navbar \/>[\s\S]*<Footer \/>[\s\S]*<\/ParentEnquiryProvider>/);
  const provider = read("src/components/parents/ParentEnquiryProvider.tsx");
  assert.match(provider, /dynamic\(\(\) => import\("@\/components\/parents\/ParentEnquiryModal"\), \{ ssr: false \}\)/);
  assert.match(provider, /\{session > 0 && \(/);
  assert.match(provider, /key=\{session\}/);
  const modal = read("src/components/parents/ParentEnquiryModal.tsx");
  assert.match(modal, /variant="scroll-sheet"/);
  assert.match(modal, /\{parentEnquiry\.title\}/);
  assert.match(read("src/components/parents/EnquireButton.tsx"), /aria-haspopup="dialog"/);
  // Every page has an Enquire now: the hero buttons and the closing band.
  for (const page of PARENT_PAGES.slice(0, 3)) assert.match(read(page), /<EnquireButton/, page);
  assert.match(read("src/components/parents/ParentEnquiryBand.tsx"), /<EnquireButton/);
});

test("Interested in is set by the page; HubSpot's page name says where it was sent from", () => {
  assert.deepEqual(parents.parentEnquiryPage("/parents/international-gcse"), { name: "International GCSE", interest: "international-gcse" });
  assert.deepEqual(parents.parentEnquiryPage("/parents/online-academy"), { name: "Online Academy", interest: "online-academy" });
  assert.deepEqual(parents.parentEnquiryPage("/parents"), { name: "Home", interest: "" });
  assert.deepEqual(parents.parentEnquiryPage("/parents/about"), { name: "About us", interest: "" });
  assert.deepEqual(parents.parentEnquiryPage("/parents/contact"), { name: "Contact us", interest: "" });
  assert.equal(enquiry.parentEnquiryPageName("International GCSE"), "Parents – International GCSE enquiry");
  assert.equal(enquiry.parentEnquiryPageName("Home"), "Parents – Home enquiry");
  assert.match(read("src/app/parents/contact/page.tsx"), /<ParentEnquiryForm initialInterest="" pageName="Contact us" \/>/);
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
    yearGroup: "Child’s current year group",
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
  assert.doesNotMatch(read("src/app/parents/layout.tsx"), /robots:/);
  const canonicals = {
    "src/app/parents/page.tsx": "/parents",
    "src/app/parents/international-gcse/page.tsx": "/parents/international-gcse",
    "src/app/parents/online-academy/page.tsx": "/parents/online-academy",
    "src/app/parents/contact/page.tsx": "/parents/contact",
  };
  for (const [page, canonical] of Object.entries(canonicals)) {
    const source = read(page);
    assert.doesNotMatch(source, /index: false/, page);
    assert.match(source, new RegExp(`alternates: \\{ canonical: "${canonical.replace(/\//g, "\\/")}" \\}`), page);
    assert.match(source, /title: parents\w+\.metaTitle,\s+description: parents\w+\.metaDescription,/, page);
  }
  const titles = [parents.parentsHome, parents.parentsGcsePage, parents.parentsOnlineAcademyPage, parents.parentsContactPage].map(
    (page) => page.metaTitle
  );
  assert.equal(new Set(titles).size, 4);
  // /parents/about keeps its canonical to /about; camps stays hidden and noindex.
  assert.match(read("src/app/parents/about/page.tsx"), /alternates: \{ canonical: "\/about" \}/);
  assert.match(read("src/app/parents/camps/page.tsx"), /robots: \{ index: false, follow: false \}/);
  const sitemap = read("src/app/sitemap.ts");
  for (const path of Object.values(canonicals)) assert.ok(sitemap.includes(`"${path}",`), path);
  assert.doesNotMatch(sitemap, /"\/parents\/(about|camps)"/);
  assert.match(read("src/app/layout.tsx"), /prefixes=\{\["\/parents"\]\}/);
});

test("footer and links: no Minerva or GEC anywhere; no partner pages on the parent side; the pages kept noindex", () => {
  assert.deepEqual(
    siteConfig.footerPartners.map((partner) => partner.label),
    ["Money Masters (with Zoud)", "ROAR with Lions Clubs", "CityFibre"]
  );
  const footer = read("src/components/layout/Footer.tsx");
  assert.match(footer, /const partners = parents\s+\? \[\]/);
  assert.match(footer, /\{partners\.length > 0 && \(/);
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
  assert.match(read("src/app/minerva/page.tsx"), /robots: \{ index: false, follow: false \}/);
  assert.match(read("src/app/gec-academy/page.tsx"), /robots: GEC_PAGE_INDEXABLE \? undefined : \{ index: false, follow: false \}/);
  assert.equal(read("src/content/gec-academy.ts").includes("export const GEC_PAGE_INDEXABLE = false;"), true);
  assert.doesNotMatch(read("src/app/sitemap.ts"), /"\/(minerva|gec-academy)"/);
});

test("content rules: no partner names, prices, codes, unconfirmed claims or testimonials on /parents", () => {
  const banned =
    /minerva|\bmva\b|\bgec\b|typeform|canvas|SIB25|sibling|discount|normally costs|first global|1,000\+|IEPQ|Sarah M|camp|safeguard|24\/7|experienced teachers|\blive (online|sessions?|lessons?|class)/i;
  assert.doesNotMatch(parentCopy(), banned);
  // No prices (currency signs are only checked in the copy: "$" is code in the components).
  assert.doesNotMatch(parentCopy(), /[£$€]|\bper (student|year)\b|\bfee\b|\bcost/i);
  for (const file of [...PARENT_PAGES, ...PARENT_COMPONENTS, "src/lib/parent-enquiry.ts"]) {
    assert.doesNotMatch(code(file), banned, file);
  }
  // Partner-neutral: virtual school partners, never named.
  assert.match(parents.parentQualification.introText, /one of our virtual school partners/);
  assert.match(parents.parentsOnlineAcademyPage.faq.items[1].paragraphs[0], /range of ages – we’ll talk you through the options/);
});

// The order a page's sections appear in its JSX.
const sectionOrder = (page, names) => {
  const source = read(page);
  const positions = names.map((name) => source.indexOf(`<${name}`));
  positions.forEach((position, i) => assert.ok(position > -1, `${page}: <${names[i]}`));
  assert.deepEqual([...positions].sort((x, y) => x - y), positions, `${page}: order`);
};
// Parent pages build every section from the school site's components: the only parent-side
// components they use are the Enquire now button and the closing enquiry band.
const parentComponentsUsed = (page) =>
  [...read(page).matchAll(/from "@\/components\/parents\/(\w+)"/g)].map((match) => match[1]).sort();

test("/parents homepage: the schools homepage's sections, with parent copy", () => {
  const home = parents.parentsHome;
  assert.equal(home.headingStart, "Online learning and an internationally recognised qualification,");
  assert.equal(home.headingItalic, "wherever you are");
  assert.match(home.lead, /OxfordAQA International GCSE Global Skills Projects/);
  assert.equal(home.primaryCta, "Enquire now");
  assert.deepEqual(home.secondaryCta, { label: "Explore the International GCSE", href: "/parents/international-gcse" });
  assert.deepEqual(home.skillsCta, { label: "Explore the Online Academy", href: "/parents/online-academy" });
  const page = "src/app/parents/page.tsx";
  sectionOrder(page, ["HeroFrame", "CriticalCurriculum", "SkillsFramework", "QualificationSection", "BookDemoSection", "ParentEnquiryBand"]);
  assert.match(read(page), /carousel=\{\{ copy: parentPillars, hideComingSoon: true \}\}/);
  assert.match(read(page), /<QualificationSection copy=\{parentQualification\} \/>/);
  assert.deepEqual(parentComponentsUsed(page), ["EnquireButton", "ParentEnquiryBand"]);
  // No two-box comparison or three steps any more.
  assert.ok(!exists("src/components/parents/HubHero.tsx"));
  assert.ok(!exists("src/components/parents/ParentSteps.tsx"));
  assert.equal(parents.parentSteps, undefined);
  // The International GCSE section: the homepage's qualification section, linking to the parent page.
  const q = parents.parentQualification;
  assert.equal(q.cta.href, "/parents/international-gcse");
  assert.equal(
    q.introText,
    "Your child doesn’t need to attend a school that offers the Global Skills GCSE to study the qualification. Through 8billionideas, families can explore how their child can access the qualification remotely through one of our virtual school partners."
  );
  // How it works: the schools' closing band, the email as plain text, an Enquire now button.
  assert.equal(`${parents.parentHowItWorks.headingLead} ${parents.parentHowItWorks.headingEmphasis}`, "How it works");
  assert.equal(
    parents.parentHowItWorks.line,
    "Get in touch with us at hello@8billionideas.com and we’ll set up a call to take you through everything – the options, how it works and the next steps for your child."
  );
  assert.doesNotMatch(read("src/components/shared/BookDemoSection.tsx"), /mailto/);
  assert.match(read(page), /<BookDemoSection copy=\{parentHowItWorks\} action=\{<EnquireButton/);
  assert.equal(parents.parentEnquiryBand.heading, "Find the right learning pathway for your child.");
  assert.equal(
    parents.parentEnquiryBand.text,
    "Whether you’re exploring the International GCSE or looking for a flexible online learning experience, our team can help you understand the options available. Tell us a little about your child and where you’re based, and a member of our team will be in touch to discuss the next steps."
  );
});

test("/parents/international-gcse: the /qualifications sections, with the parent angle", () => {
  const gcse = parents.parentsGcsePage;
  const page = "src/app/parents/international-gcse/page.tsx";
  sectionOrder(page, ["QualificationsHero", "WhySchoolsChooseIt", "HowQualificationWorks", "ProjectThemes", "PlatformBand", "ParentEnquiryBand"]);
  assert.deepEqual(parentComponentsUsed(page), ["EnquireButton", "ParentEnquiryBand"]);
  // The same hero component as /qualifications.
  assert.match(read("src/app/qualifications/page.tsx"), /<QualificationsHero/);
  assert.equal(gcse.hero.eyebrow, "OXFORDAQA INTERNATIONAL GCSE GLOBAL SKILLS PROJECTS");
  assert.match(gcse.hero.subline, /doesn’t need to attend a school that offers it/);
  // Why it matters: recognised, skills, no exams, and their school doesn't need to offer it.
  assert.deepEqual(gcse.why.benefits.map((benefit) => benefit.title), [
    "Internationally recognised",
    "Skills universities and employers value",
    "A different approach to assessment",
    "Their school doesn’t need to offer it",
  ]);
  assert.match(gcse.why.benefits[0].text, /awarded by OxfordAQA/);
  assert.match(gcse.why.benefits[3].text, /one of our virtual school partners/);
  // The clickable research questions, as on /qualifications.
  assert.match(read("src/components/gcse/ProjectThemes.tsx"), /<PillarQuestionSelector/);
});

test("/parents/online-academy: what children learn, real courses, the qualification", () => {
  const oa = parents.parentsOnlineAcademyPage;
  const page = "src/app/parents/online-academy/page.tsx";
  sectionOrder(page, [
    "HeroFrame",
    "CriticalCurriculum",
    "HowLearningWorks",
    "Progression",
    "LessonExplorer",
    "Faq",
    "QualificationSection",
    "BookDemoSection",
    "ParentEnquiryBand",
  ]);
  assert.deepEqual(parentComponentsUsed(page), ["EnquireButton", "ParentEnquiryBand"]);
  assert.match(read(page), /<LessonExplorer heading=\{lessonExplorer\} hideComingSoonPillars parents \/>/);
  // The explorer's "Get in touch" links open the parent enquiry pop-up there.
  assert.match(read("src/components/curriculum/LessonExplorer.tsx"), /ParentEnquiryLink/);
  assert.deepEqual(oa.learningFromHome.stages.map((stage) => stage.title), [
    "What is the Online Academy?",
    "How does home learning work?",
    "What does a typical learning experience look like?",
    "How are students supported?",
  ]);
  assert.ok(oa.faq.items.length <= 4);
});

test("school pages keep their own copy: the reused sections only change when given parent copy", () => {
  for (const [file, pattern] of [
    ["src/app/page.tsx", /<Hero \/>[\s\S]*<CriticalCurriculum \/>[\s\S]*<SkillsFramework \/>[\s\S]*<HowLearningWorks \/>[\s\S]*<Progression \/>[\s\S]*<QualificationSection \/>/],
    ["src/app/curriculum/page.tsx", /<LessonExplorer \/>/],
    ["src/app/qualifications/page.tsx", /<HowQualificationWorks \/>[\s\S]*<ProjectThemes \/>[\s\S]*<WhySchoolsChooseIt \/>/],
  ]) {
    assert.match(read(file), pattern, file);
  }
  assert.match(read("src/components/sections/QualificationSection.tsx"), /\{!copy && <PartnerCards \/>\}/);
  assert.match(read("src/components/sections/QualificationSection.tsx"), /\{!copy && <ChampionSchools \/>\}/);
});

test("/parents/contact: Get in touch with the form on the page; /parents/about unchanged", () => {
  assert.equal(parents.parentsContactPage.heading, "Get in touch");
  const contact = read("src/app/parents/contact/page.tsx");
  assert.match(contact, /<ParentEnquiryForm/);
  assert.match(contact, /enquire=\{false\}/);
  assert.match(read("src/app/parents/about/page.tsx"), /return <AboutContent \/>;/);
  assert.match(read("src/app/parents/about/page.tsx"), /robots: \{ index: false, follow: false \}/);
});

test("camps are hidden: out of the parent nav, /parents/camps is the 404, the code kept", async () => {
  const camps = await import("../src/content/camps.ts");
  assert.equal(camps.SHOW_PARENT_CAMPS, false);
  assert.match(read("src/app/parents/camps/page.tsx"), /if \(!SHOW_PARENT_CAMPS\) notFound\(\);/);
  assert.ok(!nav.parentNavItems.some((item) => /camp/i.test(item.label + item.href)));
  assert.ok(read("src/components/camps/CampThemes.tsx").length > 0);
});

test("all parent copy is marked for sign-off", () => {
  const source = read("src/content/parents.ts");
  assert.match(source.slice(0, 400), /DRAFT – to be signed off\. All of the copy below\./);
});

test("copy: typographic apostrophes, no em dashes", () => {
  assert.doesNotMatch(parentCopy(), /'/);
  for (const file of [...PARENT_PAGES, ...PARENT_COMPONENTS, "src/content/parents.ts", "src/lib/parent-enquiry.ts", "src/lib/countries.ts"]) {
    assert.doesNotMatch(read(file), /—/, file);
  }
});
