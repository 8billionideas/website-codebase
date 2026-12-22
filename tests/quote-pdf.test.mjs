// The quote PDF ("Download your quote (PDF)" on /pricing): its totals come from the calculator's own
// functions, it can't be made below the five-programme minimum, and it fits on one A4 page.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { priceQuote, quoteDocument, quoteFileName } from "../src/lib/pricing.ts";
import { createQuotePdf } from "../src/lib/quote-pdf.ts";

const read = (path, encoding) => readFileSync(new URL(`../public/${path}`, import.meta.url), encoding);
const assets = {
  logoSvg: read("images/logo.svg", "utf8"),
  fonts: Object.fromEntries(
    ["Light", "Regular", "Medium"].map((w) => [w.toLowerCase(), read(`fonts/poppins/Poppins-${w}.ttf`, "base64")])
  ),
};
const contacts = [
  { name: "James Shave", email: "james@8billionideas.com" },
  { name: "Cam Harris", email: "cam@8billionideas.com" },
];

test("the totals for 5, 14 and 33 programmes", () => {
  for (const [yearGroups, pillars, year, month] of [
    [5, 1, "£475", "£39.58"],
    [7, 2, "£1,310", "£109.17"],
    [11, 3, "£2,715", "£226.25"],
  ]) {
    const doc = quoteDocument(priceQuote({ cc: { yearGroups, pillars } }));
    assert.equal(doc.totalPerYear, year);
    assert.equal(doc.totalPerMonth, month);
    assert.deepEqual(doc.sections[0].rows[2], ["Programmes", String(yearGroups * pillars)]);
  }
});

test("no PDF below the five-programme minimum", () => {
  assert.equal(quoteDocument(priceQuote({ cc: { yearGroups: 4, pillars: 1 } })), null);
  assert.equal(quoteDocument(priceQuote({ cc: { yearGroups: 4, pillars: 1 }, gcse: { students: 10 } })), null);
});

test("the discount for choosing both is shown, so the lines add up to the total", () => {
  const q = priceQuote({ cc: { yearGroups: 7, pillars: 2 }, gcse: { students: 50 } });
  assert.ok(q.crossProduct.applied > 0);
  assert.equal(q.cc.charge + q.gcse.fee - q.crossProduct.applied, q.annualRecurring);
  assert.match(quoteDocument(q).discount[1], /^−£/);
});

test("the file name uses the local date", () => {
  assert.equal(quoteFileName(new Date(2026, 0, 5, 0, 30)), "8billionideas-quote-2026-01-05.pdf");
});

test("the longest quote still fits on one A4 page", () => {
  const quote = quoteDocument(priceQuote({ cc: { yearGroups: 13, pillars: 6 }, gcse: { students: 2000 } }));
  const doc = createQuotePdf({ quote, contacts, date: new Date(2026, 11, 22), assets });
  assert.equal(doc.getNumberOfPages(), 1);
  assert.deepEqual([doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight()].map(Math.round), [595, 842]);
  assert.match(doc.output(), /^%PDF-/);
});
