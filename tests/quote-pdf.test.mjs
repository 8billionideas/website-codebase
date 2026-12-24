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
    assert.deepEqual(doc.sections[0].rows[2], { label: "Programmes", value: String(yearGroups * pillars) });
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
  assert.match(quoteDocument(q).discount.value, /^−£/);
});

test("the file name uses the local date", () => {
  assert.equal(quoteFileName(new Date(2026, 0, 5, 0, 30)), "8billionideas-quote-2026-01-05.pdf");
});

// The PDF is made from the pop-up's own breakdown, extras included.
test("5, 14 and 33 programmes with and without extras: the PDF has every line and the pop-up's totals", () => {
  const extras = [
    { id: "cpd", options: { quantity: 1 } },
    { id: "assembly", options: { quantity: 2 } },
  ];
  for (const [yearGroups, pillars, year, month, credit, oneOff, first] of [
    [5, 1, "£475", "£39.58", "−£25", "£2,850", "£3,325"],
    [7, 2, "£1,310", "£109.17", "−£75", "£2,800", "£4,110"],
    [11, 3, "£2,715", "£226.25", "−£150", "£2,725", "£5,440"],
  ]) {
    const cc = { yearGroups, pillars };
    const without = quoteDocument(priceQuote({ cc }));
    assert.deepEqual([without.totalPerYear, without.totalPerMonth, without.oneOffExtras, without.totalFirstYear], [year, month, null, year]);
    const withExtras = quoteDocument(priceQuote({ cc, addOns: extras }));
    assert.deepEqual(
      [withExtras.totalPerYear, withExtras.totalPerMonth, withExtras.oneOffExtras, withExtras.totalFirstYear],
      [year, month, oneOff, first]
    );
    assert.deepEqual(
      withExtras.sections.at(-1).rows.map((r) => [r.label, r.value]),
      [["CPD × 1", "£1,975"], ["Assembly × 2", "£900"], ["Credit towards extras", credit]]
    );
  }
});

test("the audit's case: 5 programmes, 10 students and one CPD is £3,475 for the first year", () => {
  const q = priceQuote({ cc: { yearGroups: 5, pillars: 1 }, gcse: { students: 10 }, addOns: [{ id: "cpd", options: { quantity: 1 } }] });
  const doc = quoteDocument(q);
  assert.deepEqual([doc.totalPerYear, doc.totalPerMonth, doc.oneOffExtras, doc.totalFirstYear], ["£1,525", "£127.08", "£1,950", "£3,475"]);
});

test("a discount the anti-stacking rule drops isn't in the PDF, so its lines add up", () => {
  const q = priceQuote({ cc: { yearGroups: 13, pillars: 6 }, gcse: { students: 100 }, addOns: [{ id: "cpd" }, { id: "assembly" }] });
  assert.ok(q.pendingCombinationReview && (q.crossProduct.dropped || q.serviceCredit.dropped));
  const doc = quoteDocument(q);
  assert.equal(Boolean(doc.discount), q.crossProduct.applied > 0);
  assert.equal(doc.sections.at(-1).rows.some((r) => r.label === "Credit towards extras"), q.serviceCredit.applied > 0);
  assert.match(doc.notes[0], /confirm your discounts/);
});

test("the longest quote still fits on one A4 page", () => {
  const addOns = [
    { id: "cpd", options: { quantity: 10 } },
    { id: "online-experience", options: { quantity: 10 } },
    { id: "live-experience", options: { groupId: "200", days: 10 } },
    { id: "assembly", options: { quantity: 10 } },
  ];
  const quote = quoteDocument(priceQuote({ cc: { yearGroups: 13, pillars: 6 }, gcse: { students: 2000 }, addOns }));
  const doc = createQuotePdf({ quote, contacts, date: new Date(2026, 11, 22), assets });
  assert.equal(doc.getNumberOfPages(), 1);
  assert.deepEqual([doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight()].map(Math.round), [595, 842]);
  assert.match(doc.output(), /^%PDF-/);
});
