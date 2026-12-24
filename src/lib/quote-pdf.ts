import { jsPDF } from "jspdf";
import type { QuoteDocument, QuoteDocumentRow } from "@/lib/pricing";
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

  // Bottom: the contact panel, whose height sets the room left for the quote.
  const panelHeight = 74 + contacts.length * 20 + 24;
  const panelTop = PAGE.height - PAGE.margin - panelHeight;

  // Top: logo, title and date. Middle: the selection, then the totals. `scale` shrinks the gaps between
  // lines (never the text), so a long quote still fits above the panel. Returns the last baseline;
  // draw: false only measures.
  const layout = (scale: number, draw: boolean) => {
    const gap = (points: number) => points * scale;
    const write: typeof text = (...args) => draw && text(...args);
    const line = (at: number) => draw && rule(at);
    let y = 93 + gap(75);
    write("Your quote", PAGE.margin, y, 34, { weight: "light" });
    y += 24;
    write(date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), PAGE.margin, y, 11, { color: MUTED });
    const row = ({ label, value, note }: QuoteDocumentRow) => {
      write(label, PAGE.margin, y, 11, { color: MUTED });
      write(value, RIGHT, y, 11, { align: "right" });
      if (note) {
        y += 12;
        write(note, PAGE.margin, y, 8.5, { color: MUTED });
      }
    };
    y += gap(42);
    for (const section of quote.sections) {
      write(section.title, PAGE.margin, y, 13, { weight: "medium" });
      y += gap(12);
      line(y);
      for (const item of section.rows) {
        y += gap(21);
        row(item);
      }
      y += gap(34);
    }
    if (quote.discount) {
      row(quote.discount);
      y += gap(22);
    }
    line(y - gap(8));
    y += gap(16);
    const total = (label: string, value: string) => {
      write(label, PAGE.margin, y, 11, { color: MUTED });
      write(value, RIGHT, y, 11, { align: "right" });
      y += gap(21);
    };
    total("Total per year", quote.totalPerYear);
    total("Total per month (billed annually)", quote.totalPerMonth);
    if (quote.oneOffExtras) total("One-off extras", quote.oneOffExtras);
    // Partly fixed, so the large figure always clears the row above.
    y += 8 + gap(6);
    write("Total for the first year", PAGE.margin, y, 15, { weight: "medium" });
    write(quote.totalFirstYear, RIGHT, y, 24, { weight: "medium", align: "right" });
    y += gap(12);
    doc.setFont("Poppins-regular", "normal").setFontSize(9);
    for (const note of quote.notes) {
      for (const part of doc.splitTextToSize(note, RIGHT - PAGE.margin) as string[]) {
        y += 13;
        write(part, PAGE.margin, y, 9, { color: MUTED });
      }
    }
    return y;
  };

  drawSvg(doc, assets.logoSvg, PAGE.margin, PAGE.margin, 164);
  // The largest scale that ends 20pt above the panel (line gaps grow evenly with it).
  const full = layout(1, false);
  const fixed = layout(0, false);
  layout(Math.min(1, (panelTop - 20 - fixed) / (full - fixed)), true);

  doc.setFillColor(MINT);
  doc.roundedRect(PAGE.margin, panelTop, RIGHT - PAGE.margin, panelHeight, 12, 12, "F");
  const left = PAGE.margin + 24;
  let y = panelTop + 34;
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
