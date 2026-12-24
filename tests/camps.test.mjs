// /families/camps (parents branch): the copy in src/content/camps.ts, the DRAFT markers, the theme
// cards (not clickable) and the contact email.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as camps from "../src/content/camps.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const FILES = [
  "src/content/camps.ts",
  "src/app/families/camps/page.tsx",
  "src/components/camps/CampThemes.tsx",
  "src/components/camps/CampImageSlot.tsx",
];

test("hero copy, buttons to the themes and the contact section", () => {
  const { campsHero } = camps;
  assert.equal(campsHero.eyebrow, "CAMPS");
  assert.equal(`${campsHero.headingStart} ${campsHero.headingEnd}`, "Holiday camps that bring learning to life");
  assert.equal(campsHero.headingEnd, "bring learning to life");
  assert.equal(
    campsHero.lead,
    "Hands-on holiday camps for children aged 5–11, where they invent, design, build and present – building creativity, confidence and real-world skills, and leaving them buzzing about what they can do."
  );
  assert.deepEqual(campsHero.primaryCta, { label: "Explore our camps", href: "#camp-themes" });
  assert.deepEqual(campsHero.secondaryCta, { label: "Get in touch", href: "#camps-contact" });
  const page = read("src/app/families/camps/page.tsx");
  assert.match(page, /<em className="text-accent">\{campsHero\.headingEnd\}<\/em>/);
  assert.match(page, /id="camp-themes"/);
  assert.match(page, /id="camps-contact"/);
  assert.match(page, /pageMetadata\("\/families\/camps", \{ index: false \}\)/);
});

test("every camp includes", () => {
  assert.equal(camps.campIncludes.heading, "Every camp includes");
  assert.deepEqual(
    camps.campIncludes.items.map((item) => item.text),
    [
      "Screen-free, interactive activities",
      "Creative projects and challenges",
      "Teamwork and collaboration",
      "Confidence-building presentations",
      "New friendships and unforgettable memories",
      "A special end-of-week showcase for families",
    ]
  );
});

test("four camp themes, ages 5–11, none clickable", () => {
  assert.equal(camps.campThemesSection.heading, "Our camp themes");
  assert.equal(camps.campThemesSection.lead, "Each week has its own theme, packed with hands-on challenges.");
  assert.equal(camps.campThemesSection.findOutMore, undefined);
  assert.deepEqual(
    camps.campThemes.map((theme) => [theme.id, theme.title, theme.ageTag, "details" in theme]),
    [
      ["little-architects", "Little Architects", "Ages 5–11", false],
      ["invention-week", "Invention Week", "Ages 5–11", false],
      ["into-the-future", "Into the Future", "Ages 5–11", false],
      ["life-in-the-future", "Life in the Future", "Ages 5–11", false],
    ]
  );
  for (const theme of camps.campThemes) {
    assert.ok(theme.image.src.startsWith("/images/camps/"), theme.id);
    assert.equal(theme.image.ready, false, theme.id);
  }
  // No pop-out, hash, button, hover lift/outline or "Find out more" on the cards.
  const cards = read("src/components/camps/CampThemes.tsx");
  assert.doesNotMatch(cards, /use client|ModalShell|location\.hash|<button|onClick|hover:|translate|cursor-pointer|findOutMore|id=\{/);
});

test("the Little Architects pop-out content is kept, word for word, but not shown", () => {
  const source = read("src/content/camps.ts");
  assert.match(source, /\/\/ Pop-out content – not currently shown\n(\/\/.*\n)*export const littleArchitectsDetails: CampDetails = \{/);
  // Not used anywhere (comments aside).
  const code = (file) => read(file).split("\n").filter((line) => !line.trim().startsWith("//")).join("\n");
  for (const file of FILES.slice(1)) assert.doesNotMatch(code(file), /littleArchitectsDetails/, file);
  const d = camps.littleArchitectsDetails;
  assert.equal(d.intro, "We are delighted to welcome your child to Little Architects!");
  assert.equal(d.paragraphs.length, 2);
  assert.match(d.paragraphs[0], /^Throughout this exciting programme, students will step into the shoes of architects/);
  assert.match(d.paragraphs[1], /special Little Architects Showcase\.$/);
  assert.equal(d.learn.length, 7);
  assert.deepEqual(d.skills, [
    "Creativity & Innovation",
    "Design Thinking",
    "Teamwork & Collaboration",
    "Problem-Solving",
    "Communication",
    "Leadership",
    "Critical Thinking",
    "Confidence & Presentation Skills",
  ]);
  assert.equal(d.bring.length, 8);
  assert.equal(d.bringNote, "Please make sure all materials are clean and safe for use in a classroom.");
  assert.equal(d.wear, "Comfortable clothing suitable for hands-on activities and creative projects.");
  assert.equal(d.closing, "We look forward to a fantastic week of creativity, collaboration and innovation!");
});

test("DRAFT items are marked for the camps team", () => {
  const source = read("src/content/camps.ts");
  const marked = (text) => {
    const at = source.indexOf(text);
    assert.ok(at > 0, text);
    return source.slice(Math.max(0, at - 260), at).includes("// DRAFT – confirm with camps team");
  };
  for (const text of [
    "Sessions are led by experienced facilitators",
    'title: "Invention Week"',
    'title: "Into the Future"',
    'title: "Life in the Future"',
    "Timings may vary by venue.",
    "Camps run at partner schools in Dubai and across the wider Gulf.",
    "New camp dates are coming soon.",
  ])
    assert.ok(marked(text), text);
  assert.ok(!marked('title: "Little Architects"'));
});

test("contact: camps@ as plain text (no mailto), and no phone number", () => {
  assert.equal(camps.CAMPS_EMAIL, "camps@8billionideas.com");
  assert.equal(camps.CAMPS_PHONE, undefined);
  assert.equal(camps.campsContact.phoneLabel, undefined);
  const page = read("src/app/families/camps/page.tsx");
  assert.match(page, /\{CAMPS_EMAIL\}/);
  assert.doesNotMatch(page, /href=\{?["`]mailto/);
  for (const file of FILES) assert.doesNotMatch(read(file), /tel:|\+971|Phone/, file);
  assert.match(
    read("CLAUDE.md"),
    /\/families\/camps \(parents branch, currently hidden\), which shows camps@8billionideas\.com as plain text \(no mailto links\) as its only contact option/
  );
});

test("no GEMS, no em dashes, typographic apostrophes", () => {
  for (const file of FILES) {
    assert.doesNotMatch(read(file), /gems/i, file);
    assert.doesNotMatch(read(file), /—/, file);
  }
  assert.doesNotMatch(JSON.stringify(camps), /'/);
});
