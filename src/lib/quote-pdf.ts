import { jsPDF } from "jspdf";
import type { QuoteDocument } from "@/lib/pricing";
import type { EmailContact } from "@/lib/site-config";

// Draws the quote PDF: one A4 page, in points. Loaded only when "Download your quote (PDF)" is
// clicked (jsPDF is large). The numbers all come from quoteDocument() in src/lib/pricing.ts.

export interface QuotePdfAssets {
  // public/images/logo.svg, as text: its paths are drawn as vectors, so the logo stays sharp.
  logoSvg: string;
  // The Poppins TTFs in public/fonts/poppins, base64.
  fonts: { light: string; regular: string; medium: string };
}

const INK = "#16213D";
const MUTED = "#5C6477";
const RULE = "#DFE1E6";
const MINT = "#E6F9F2";
const LINK = "#0B7A55";

const PAGE = { width: 595.28, height: 841.89, margin: 56 };
const RIGHT = PAGE.width - PAGE.margin;
const WEBSITE = { label: "www.8billionideas.com", url: "https://www.8billionideas.com" };

type Weight = "light" | "regular" | "medium";

// Draws an SVG made of filled <path>s that use only the absolute M, L, H, V, C and Z commands (as
// logo.svg does), at the given width; the height follows the viewBox, so its proportions are kept.
function drawSvg(doc: jsPDF, svg: string, x: number, y: number, width: number) {
  const viewBox = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!viewBox) throw new Error("The logo has no viewBox");
  const scale = width / Number(viewBox[1]);
  for (const tag of svg.match(/<path\b[^>]*>/g) ?? []) {
    const d = tag.match(/\sd="([^"]+)"/)?.[1] ?? "";
    const ops: { op: string; c: number[] }[] = [];
    let at = [0, 0];
    for (const [, command, args] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
      const n = (args.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
      const add = (op: string, points: number[]) => {
        ops.push({ op, c: points.map((value, i) => (i % 2 ? y : x) + value * scale) });
        at = points.slice(-2);
      };
      if (command === "M") add("m", n);
      else if (command === "L") for (let i = 0; i < n.length; i += 2) add("l", n.slice(i, i + 2));
      else if (command === "H") for (const value of n) add("l", [value, at[1]]);
      else if (command === "V") for (const value of n) add("l", [at[0], value]);
      else if (command === "C") for (let i = 0; i < n.length; i += 6) add("c", n.slice(i, i + 6));
      else if (command === "Z") ops.push({ op: "h", c: [] });
      else throw new Error(`Unsupported logo path command: ${command}`);
    }
    doc.setFillColor(tag.match(/fill="(#[0-9A-Fa-f]{6})"/)?.[1] ?? INK);
    doc.path(ops);
    doc.fill();
  }
}

export function createQuotePdf({
  quote,
  contacts,
  date,
  assets,
}: {
  quote: QuoteDocument;
  contacts: Pick<EmailContact, "name" | "email">[];
  date: Date;
  assets: QuotePdfAssets;
}): jsPDF {
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
  doc.setProperties({ title: "Your quote", author: "8billionideas" });
  doc.setLanguage("en-GB");
  for (const [weight, data] of Object.entries(assets.fonts)) {
    doc.addFileToVFS(`Poppins-${weight}.ttf`, data);
    doc.addFont(`Poppins-${weight}.ttf`, `Poppins-${weight}`, "normal");
  }

  const text = (
    value: string,
    x: number,
    y: number,
    size: number,
    { weight = "regular", color = INK, align = "left" }: { weight?: Weight; color?: string; align?: "left" | "right" } = {}
  ) => {
    doc.setFont(`Poppins-${weight}`, "normal").setFontSize(size).setTextColor(color);
    doc.text(value, x, y, { align });
  };
  const rule = (y: number) => {
    doc.setDrawColor(RULE).setLineWidth(0.75).line(PAGE.margin, y, RIGHT, y);
  };

  // Top: logo, title and date.
  drawSvg(doc, assets.logoSvg, PAGE.margin, PAGE.margin, 164);
  let y = 168;
  text("Your quote", PAGE.margin, y, 34, { weight: "light" });
  y += 24;
  text(date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), PAGE.margin, y, 11, { color: MUTED });

  // Middle: the selection, then the totals.
  y += 42;
  for (const section of quote.sections) {
    text(section.title, PAGE.margin, y, 13, { weight: "medium" });
    y += 12;
    rule(y);
    for (const [label, value] of section.rows) {
      y += 21;
      text(label, PAGE.margin, y, 11, { color: MUTED });
      text(value, RIGHT, y, 11, { align: "right" });
    }
    y += 34;
  }
  if (quote.discount) {
    text(quote.discount[0], PAGE.margin, y, 11, { color: MUTED });
    text(quote.discount[1], RIGHT, y, 11, { align: "right" });
    y += 22;
  }
  rule(y - 8);
  y += 22;
  text("Total per year", PAGE.margin, y, 15, { weight: "medium" });
  text(quote.totalPerYear, RIGHT, y, 24, { weight: "medium", align: "right" });
  y += 25;
  text("Total per month (billed annually)", PAGE.margin, y, 11, { color: MUTED });
  text(quote.totalPerMonth, RIGHT, y, 13, { align: "right" });
  y += 34;
  text("This is an estimate. We'll confirm everything in your final quote.", PAGE.margin, y, 10.5, { color: MUTED });

  // Bottom: the contact panel.
  const panelHeight = 74 + contacts.length * 20 + 24;
  const panelTop = PAGE.height - PAGE.margin - panelHeight;
  doc.setFillColor(MINT);
  doc.roundedRect(PAGE.margin, panelTop, RIGHT - PAGE.margin, panelHeight, 12, 12, "F");
  const left = PAGE.margin + 24;
  y = panelTop + 34;
  text("Questions or ready to go ahead? Get in touch:", left, y, 13, { weight: "medium" });
  y += 8;
  for (const { name, email } of contacts) {
    y += 20;
    text(`${name} – ${email}`, left, y, 11);
  }
  y += 24;
  text(WEBSITE.label, left, y, 11, { weight: "medium", color: LINK });
  doc.link(left, y - 11, doc.getTextWidth(WEBSITE.label), 15, { url: WEBSITE.url });

  return doc;
}
