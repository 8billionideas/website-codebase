// Titles, descriptions and the sharing image (src/content/page-meta.ts), and that every page uses them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { FAMILIES_NOT_FOUND_META, FAMILIES_SHARE_IMAGE, NOT_FOUND_META, PAGE_META, SHARE_IMAGE } from "../src/content/page-meta.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const entries = [...Object.entries(PAGE_META), ["404", NOT_FOUND_META], ["families 404", FAMILIES_NOT_FOUND_META]];

test("titles are at most 60 characters and descriptions at most 155", () => {
  for (const [path, { title, description }] of entries) {
    assert.ok(title.length <= 60, `${path}: title is ${title.length} characters`);
    assert.ok(description.length <= 155, `${path}: description is ${description.length} characters`);
  }
});

test("every title and description is unique", () => {
  assert.equal(new Set(entries.map(([, m]) => m.title)).size, entries.length);
  assert.equal(new Set(entries.map(([, m]) => m.description)).size, entries.length);
});

test("titles and descriptions follow the house style", () => {
  for (const [path, { title, description }] of entries) {
    const text = `${title} ${description}`;
    assert.doesNotMatch(text, /—|8 ?Billion ?Ideas|8BillionIdeas/, path);
    if (/GCSE/.test(description)) assert.match(description, /OxfordAQA International GCSE/, path);
  }
});

test("every case study has its own entry", () => {
  const slugs = [...read("src/lib/case-studies.ts").matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]);
  assert.ok(slugs.length >= 5);
  for (const slug of slugs) assert.ok(`/case-studies/${slug}` in PAGE_META, slug);
});

test("every page takes its metadata from pageMetadata()", () => {
  const files = readdirSync(new URL("src/app/", root), { recursive: true }).filter((f) => f.endsWith("page.tsx"));
  // Placeholder pages that are the site's 404 while SHOW_UNFINISHED_PAGES is false, and the families 404.
  const notPages = /^(courses|critical-curriculum|delivery-support|find-out-more|families\/\[\.\.\.slug\])\//;
  for (const file of files.filter((f) => !notPages.test(f))) {
    assert.match(read(`src/app/${file}`), /pageMetadata\(/, file);
  }
});

test("the sharing images exist at 1200 × 630", () => {
  for (const image of [SHARE_IMAGE, FAMILIES_SHARE_IMAGE]) {
    const png = readFileSync(new URL(`public${image.url}`, root));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], image.url);
    assert.deepEqual([image.width, image.height], [1200, 630], image.url);
  }
});
