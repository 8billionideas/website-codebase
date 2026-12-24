// The /pricing maths, in one pure, tested module (tests/pricing.test.mjs). Every amount is in
// whole pence; formatMoney() turns pence into "£1,167.50" / "£450" for display.
// Rules version 2026-11-06: marginal Critical Curriculum programme bands (£95 / £75 / £55 / £40) with a
// five-programme minimum, a whole-cohort GCSE rate, a conditional cross-product benefit (X), a
// CC-earned add-on credit (S) and an anti-stacking rule.

// Add-on credits per Decisions 48–49; Decision 50 pending.
export const PRICE_RULES_VERSION = "2026-11-06";

// Calculator product selected on load: "cc" is Critical Curriculum (the others are "gcse" and "both").
export const DEFAULT_PRODUCT = "cc";

const pounds = (amount: number) => Math.round(amount * 100);
const pct = (pence: number, percent: number) => Math.round((pence * percent) / 100);

// ── Critical Curriculum (CC) ────────────────────────────────────────────────────────────────
// One unit (a "programme" on the site) = one pillar in one year group. Six pillars are available now
// (Sustainability and Technology are coming soon), so up to 13 × 6 = 78 programmes. Either count can
// be set to 0, which clears the selection.

export const YEAR_GROUPS_MIN = 0;
export const YEAR_GROUPS_MAX = 13;
export const PILLARS_MIN = 0;
export const PILLARS_MAX = 6;
export const DEFAULT_YEAR_GROUPS = 1;
export const DEFAULT_PILLARS = 1;
export const CC_UNITS_MAX = YEAR_GROUPS_MAX * PILLARS_MAX;

// A standard annual licence needs at least five programmes (£475). Below that there's no CC price
// and no CC quote request.
export const CC_MIN_UNITS = 5;

// Marginal bands: each band prices only the units inside it, so adding programmes never changes the
// price of the ones already selected.
export interface CcBand {
  from: number; // first unit in the band
  to: number | null; // last unit, or null for "and above"
  rate: number; // pence per unit
}

export const CC_BANDS: CcBand[] = [
  { from: 1, to: 13, rate: pounds(95) },
  { from: 14, to: 32, rate: pounds(75) },
  { from: 33, to: 64, rate: pounds(55) },
  { from: 65, to: null, rate: pounds(40) },
];

// List price per unit (the first band's rate): the "Full price" before lower band rates.
export const CC_LIST_RATE = CC_BANDS[0].rate;

export const ccUnits = (yearGroups: number, pillars: number) => yearGroups * pillars;

// How many units fall in each band, and what they cost ("13 × £95 = £1,235"); bands with none are left out.
export interface CcBandLine {
  band: CcBand;
  units: number;
  subtotal: number;
}

export function ccBandLines(units: number): CcBandLine[] {
  return CC_BANDS.map((band) => {
    const inBand = Math.max(0, Math.min(units, band.to ?? Infinity) - band.from + 1);
    return { band, units: inBand, subtotal: inBand * band.rate };
  }).filter((line) => line.units > 0);
}

export function ccCharge(units: number): number {
  return ccBandLines(units).reduce((sum, line) => sum + line.subtotal, 0);
}

// "none" (nothing selected), "below-minimum" (1–4) or "licence" (5+).
export type CcStatus = "none" | "below-minimum" | "licence";

export function ccStatus(units: number): CcStatus {
  return units <= 0 ? "none" : units < CC_MIN_UNITS ? "below-minimum" : "licence";
}

// Units still needed for a standard licence (0 once there are enough).
export const ccUnitsNeeded = (units: number) => Math.max(0, CC_MIN_UNITS - units);

export const ccList = (units: number) => units * CC_LIST_RATE;

// The rate of the nth unit (the band it falls in).
export function ccUnitRate(n: number): number {
  return (CC_BANDS.find((b) => n >= b.from && (b.to === null || n <= b.to)) ?? CC_BANDS[0]).rate;
}

export interface CcNextBand {
  threshold: number; // the first unit at the next rate (14, 33 or 65)
  needed: number; // units to add to reach it
  rate: number; // the rate from that unit on
  currentRate: number; // the rate of the band the units are in now
}

export function ccNextBand(units: number): CcNextBand | null {
  const next = CC_BANDS.find((b) => b.from > Math.max(1, units));
  if (!next) return null;
  return { threshold: next.from, needed: next.from - units, rate: next.rate, currentRate: ccUnitRate(Math.max(1, units)) };
}

// The next-band nudge under the programme bar (null when nothing is selected):
// "Add 9 more programmes to unlock £75 for additional programmes", "Your next programme is £55" (one
// away), or, in the last band, "Additional programmes are £40 each".
export function ccNextBandMessage(units: number): string | null {
  if (units <= 0) return null;
  const next = ccNextBand(units);
  if (!next) return `Additional programmes are ${formatMoney(CC_BANDS[CC_BANDS.length - 1].rate)} each`;
  if (next.needed === 1) return `Your next programme is ${formatMoney(next.rate)}`;
  return `Add ${next.needed} more programmes to unlock ${formatMoney(next.rate)} for additional programmes`;
}

export interface CcPrice {
  yearGroups: number;
  pillars: number;
  units: number;
  list: number;
  charge: number;
  saving: number;
}

export function priceCc(yearGroups: number, pillars: number): CcPrice {
  const units = ccUnits(yearGroups, pillars);
  const charge = ccCharge(units);
  const list = ccList(units);
  return { yearGroups, pillars, units, list, charge, saving: list - charge };
}

// ── International GCSE ──────────────────────────────────────────────────────────────────────
// One whole-cohort rate for every student (the cliffs between bands are intentional).

export const STUDENTS_MIN = 10;
export const STUDENTS_MAX = 2000;
export const DEFAULT_STUDENTS = 10;

export interface GcseBand {
  min: number;
  max: number | null;
  rate: number; // pence per student
}

export const GCSE_BANDS: GcseBand[] = [
  { min: 10, max: 25, rate: pounds(105) },
  { min: 26, max: 50, rate: pounds(85) },
  { min: 51, max: 100, rate: pounds(65) },
  { min: 101, max: 150, rate: pounds(50) },
  { min: 151, max: 199, rate: pounds(45) },
  { min: 200, max: null, rate: pounds(40) },
];

export function gcseBand(students: number): GcseBand {
  return GCSE_BANDS.find((b) => students >= b.min && (b.max === null || students <= b.max)) ?? GCSE_BANDS[0];
}

export const gcseRate = (students: number) => gcseBand(students).rate;
export const gcseFee = (students: number) => students * gcseRate(students);

export const gcseBandLabel = (band: GcseBand) => (band.max === null ? `${band.min}+` : `${band.min}–${band.max}`);

export interface GcseNextBand {
  threshold: number; // 26, 51, 101, 151 or 200
  needed: number;
  rate: number;
}

export function gcseNextBand(students: number): GcseNextBand | null {
  const next = GCSE_BANDS.find((b) => b.min > students);
  return next ? { threshold: next.min, needed: next.min - students, rate: next.rate } : null;
}

export interface GcsePrice {
  students: number;
  rate: number;
  fee: number;
  band: string; // "26–50"
  full: number; // every student at the top rate (£105), for showing the saving
  saving: number; // full − fee
}

export function priceGcse(students: number): GcsePrice {
  const band = gcseBand(students);
  const fee = students * band.rate;
  const full = students * GCSE_BANDS[0].rate;
  return { students, rate: band.rate, fee, band: gcseBandLabel(band), full, saving: full - fee };
}

// ── Cross-product benefit (X) ───────────────────────────────────────────────────────────────
// Both products, 15+ students: MIN(£10 × students, £300, 15% of the CC list, 5% of the GCSE fee),
// never more than the CC charge. Conditional: earned once the GCSE cohort is purchased and activated.

export const CROSS_PRODUCT_MIN_STUDENTS = 15;
export const CROSS_PRODUCT_CAP = pounds(300);

export function crossProductBenefit(cc: CcPrice | undefined, gcse: GcsePrice | undefined): number {
  if (!cc || !gcse || gcse.students < CROSS_PRODUCT_MIN_STUDENTS) return 0;
  const x = Math.min(gcse.students * pounds(10), CROSS_PRODUCT_CAP, pct(cc.list, 15), pct(gcse.fee, 5));
  return Math.min(x, cc.charge);
}

// Students still needed to qualify (null once there are enough).
export function crossProductHint(students: number): number | null {
  return students < CROSS_PRODUCT_MIN_STUDENTS ? CROSS_PRODUCT_MIN_STUDENTS - students : null;
}

// ── Services (quote add-ons) ────────────────────────────────────────────────────────────────

export type AddOnId = "cpd" | "online-experience" | "live-experience" | "assembly";
export type LiveGroupId = "50" | "100" | "150" | "200";

export interface LiveExperienceGroup {
  id: LiveGroupId;
  label: string; // "Up to 50 students"
  shortLabel: string; // "Up to 50"
  facilitators: number;
  pricePerDay: number; // pence
}

// One facilitator for every 50 students; larger groups are quoted separately.
export const LIVE_EXPERIENCE_GROUPS: LiveExperienceGroup[] = [
  { id: "50", label: "Up to 50 students", shortLabel: "Up to 50", facilitators: 1, pricePerDay: pounds(900) },
  { id: "100", label: "Up to 100 students", shortLabel: "Up to 100", facilitators: 2, pricePerDay: pounds(1800) },
  { id: "150", label: "Up to 150 students", shortLabel: "Up to 150", facilitators: 3, pricePerDay: pounds(2700) },
  { id: "200", label: "Up to 200 students", shortLabel: "Up to 200", facilitators: 4, pricePerDay: pounds(3600) },
];

export const ADD_ON_QUANTITY_MIN = 1;
export const ADD_ON_QUANTITY_MAX = 10;

export interface QuoteAddOn {
  id: AddOnId;
  title: string; // also the HubSpot multi-checkbox option value
  shortTitle: string; // used in summary lines ("Live Experience · up to 100 students · 2 days")
  description: string;
  // "fixed": price as shown; "group-days": group price per day × days; "quantity": price × quantity.
  pricing: "fixed" | "group-days" | "quantity";
  price: number; // pence; for "group-days", the lowest group's price per day
  unit: string;
}

export const QUOTE_ADD_ONS: QuoteAddOn[] = [
  {
    id: "cpd",
    title: "CPD",
    shortTitle: "CPD",
    description: "Practical training that helps staff feel confident using the platform and delivering the learning.",
    pricing: "quantity",
    price: pounds(1975),
    unit: "per booking",
  },
  {
    id: "online-experience",
    title: "Online Experience",
    shortTitle: "Online Experience",
    description: "Interactive online sessions for your students, led by the 8billionideas team.",
    pricing: "quantity",
    price: pounds(995),
    unit: "each",
  },
  {
    id: "live-experience",
    title: "Live Experience (full day)",
    shortTitle: "Live Experience",
    description: "A full day of facilitator-led workshops in school, with one facilitator for every 50 students.",
    pricing: "group-days",
    price: LIVE_EXPERIENCE_GROUPS[0].pricePerDay,
    unit: "per day",
  },
  {
    id: "assembly",
    title: "Assembly (Showcase / Live Showcase)",
    shortTitle: "Assembly",
    description: "A live assembly or showcase to launch the programme or celebrate students' work.",
    pricing: "quantity",
    price: pounds(450),
    unit: "per assembly",
  },
];

export interface AddOnOptions {
  groupId?: LiveGroupId; // Live Experience
  days?: number; // Live Experience
  quantity?: number; // CPD, Online Experience and Assembly
}

export interface SelectedAddOn {
  id: AddOnId;
  options?: AddOnOptions;
}

export function getAddOn(id: AddOnId): QuoteAddOn {
  const addOn = QUOTE_ADD_ONS.find((a) => a.id === id);
  if (!addOn) throw new Error(`Unknown add-on "${id}"`);
  return addOn;
}

export function getLiveGroup(id: LiveGroupId = "50"): LiveExperienceGroup {
  return LIVE_EXPERIENCE_GROUPS.find((g) => g.id === id) ?? LIVE_EXPERIENCE_GROUPS[0];
}

export const clampQuantity = (n: number | undefined) =>
  Math.min(ADD_ON_QUANTITY_MAX, Math.max(ADD_ON_QUANTITY_MIN, Math.round(n ?? 1)));

export function addOnCost(addOn: QuoteAddOn | AddOnId, options: AddOnOptions = {}): number {
  const a = typeof addOn === "string" ? getAddOn(addOn) : addOn;
  switch (a.pricing) {
    case "fixed":
      return a.price;
    case "group-days":
      return getLiveGroup(options.groupId).pricePerDay * clampQuantity(options.days);
    case "quantity":
      return a.price * clampQuantity(options.quantity);
  }
}

export function addOnsTotal(addOns: SelectedAddOn[]): number {
  return addOns.reduce((sum, a) => sum + addOnCost(a.id, a.options), 0);
}

// ── CC-earned add-on credit (S): Decisions 48–49 ─────────────────────────────────────────────
// One shared allowance per Critical Curriculum purchase (requires CC), by units. Every standard
// add-on is eligible, each line capped at a percentage of its fee. Credits are applied line by line
// in a fixed order until the allowance runs out. (Virtual CPD and separate facilitator-led services
// are excluded; they aren't selectable here.)

export function creditAllowance(units: number): number {
  if (units >= 36) return pounds(300);
  if (units >= 18) return pounds(150);
  if (units >= 6) return pounds(75);
  if (units >= 1) return pounds(25);
  return 0;
}

// Per-line credit cap, as a percentage of the line's fee.
export const CREDIT_CAP_PERCENT: Record<AddOnId, number> = {
  cpd: 10, // per booking
  "online-experience": 10, // per experience
  "live-experience": 5, // of the line's fee (group rate × days)
  assembly: 5, // per assembly
};

// The fixed order credits are applied in.
export const CREDIT_ORDER: AddOnId[] = ["cpd", "online-experience", "live-experience", "assembly"];

// The most a line can receive: per unit × quantity for add-ons priced per item; a percentage of the
// line's fee for the Live Experience.
export function creditCeiling(id: AddOnId, options: AddOnOptions = {}): number {
  const a = getAddOn(id);
  const percent = CREDIT_CAP_PERCENT[id];
  if (a.pricing === "quantity") return pct(a.price, percent) * clampQuantity(options.quantity);
  return pct(addOnCost(id, options), percent);
}

export interface CreditLine {
  id: AddOnId;
  options: AddOnOptions;
  label: string;
  fee: number;
  pct: number;
  ceiling: number;
  credit: number; // earned on this line (before the anti-stacking rule)
}

export interface AddOnCredits {
  allowance: number;
  lines: CreditLine[]; // in CREDIT_ORDER
  total: number; // S
  remaining: number;
}

export function addOnCredits(cc: CcPrice | undefined, addOns: SelectedAddOn[]): AddOnCredits {
  const allowance = cc ? creditAllowance(cc.units) : 0;
  let remaining = allowance;
  const lines = CREDIT_ORDER.flatMap((id) => addOns.filter((a) => a.id === id)).map(({ id, options = {} }) => {
    const fee = addOnCost(id, options);
    const ceiling = creditCeiling(id, options);
    const credit = Math.min(ceiling, remaining);
    remaining -= credit;
    return { id, options, label: addOnLineLabel(id, options), fee, pct: CREDIT_CAP_PERCENT[id], ceiling, credit };
  });
  return { allowance, lines, total: allowance - remaining, remaining };
}

// ── A whole quote ───────────────────────────────────────────────────────────────────────────

export interface QuoteInput {
  cc?: { yearGroups: number; pillars: number };
  gcse?: { students: number };
  addOns?: SelectedAddOn[];
}

export interface QuoteService extends CreditLine {
  cost: number; // = fee
  creditApplied: number; // after the anti-stacking rule
  net: number; // fee − creditApplied
}

export type Stacking =
  // Exactly one line has credit: C = MIN(20% of that line's fee, 15% of the CC list).
  | { basis: "single-line"; lineId: AddOnId; cap: number; combined: number; outcome: "both" | "larger" }
  // More than one line has credit (Decision 50 pending): only the larger benefit applies.
  | { basis: "multi-line"; cap: null; combined: number; outcome: "larger" };

// What was chosen for the Critical Curriculum, priced or not.
export interface CcSelection {
  yearGroups: number;
  pillars: number;
  units: number;
  status: CcStatus;
  needed: number; // units still needed for a licence
}

export interface QuoteBreakdown {
  rulesVersion: string;
  ccSelection?: CcSelection;
  // Only set from the five-programme minimum: below it the CC has no price, earns no benefits and
  // can't be requested.
  cc?: CcPrice;
  gcse?: GcsePrice;
  // The combined (cross-product) benefit: what was earned, what applies, and whether it was dropped.
  crossProduct: { earned: number; applied: number; dropped: boolean };
  // The add-on credit: the CC allowance, S earned and applied, and what's left of the allowance.
  serviceCredit: { allowance: number; earned: number; applied: number; dropped: boolean; remaining: number };
  // Anti-stacking, when both benefits are earned.
  stacking: Stacking | null;
  // Decision 50 pending: set when more than one service line has credit alongside X.
  pendingCombinationReview: boolean;
  services: QuoteService[];
  servicesTotal: number;
  annualRecurring: number;
  // annualRecurring ÷ 12, to the penny (shown as "Total per month"; billing is still annual).
  monthlyRecurring: number;
  oneOff: number;
  year1Total: number;
  // False while the CC is chosen with fewer than five programmes (or nothing is chosen at all).
  quoteReady: boolean;
}

export function priceQuote({ cc: ccInput, gcse: gcseInput, addOns = [] }: QuoteInput): QuoteBreakdown {
  const ccSelection: CcSelection | undefined = ccInput && {
    ...ccInput,
    units: ccUnits(ccInput.yearGroups, ccInput.pillars),
    status: ccStatus(ccUnits(ccInput.yearGroups, ccInput.pillars)),
    needed: ccUnitsNeeded(ccUnits(ccInput.yearGroups, ccInput.pillars)),
  };
  const cc = ccSelection?.status === "licence" ? priceCc(ccSelection.yearGroups, ccSelection.pillars) : undefined;
  const gcse = gcseInput ? priceGcse(gcseInput.students) : undefined;
  const x = crossProductBenefit(cc, gcse);
  const credits = addOnCredits(cc, addOns);
  const s = credits.total;

  // Anti-stacking, when both X and S are earned (ties keep the recurring X).
  let xApplied = x;
  let sApplied = s;
  let stacking: Stacking | null = null;
  let pendingCombinationReview = false;
  if (x > 0 && s > 0) {
    const combined = x + s;
    const credited = credits.lines.filter((l) => l.credit > 0);
    if (credited.length === 1) {
      const line = credited[0];
      const cap = Math.min(pct(line.fee, 20), pct(cc?.list ?? 0, 15));
      const outcome = combined <= cap ? "both" : "larger";
      stacking = { basis: "single-line", lineId: line.id, cap, combined, outcome };
    } else {
      // Decision 50 pending: multi-service GCSE stacking basis; do not hard-code an interpretation.
      // Conservative: no combined cap; only the larger benefit applies, flagged for the team's review.
      stacking = { basis: "multi-line", cap: null, combined, outcome: "larger" };
      pendingCombinationReview = true;
    }
    if (stacking.outcome === "larger") {
      if (s > x) xApplied = 0;
      else sApplied = 0;
    }
  }

  const services: QuoteService[] = credits.lines.map((line) => {
    const creditApplied = sApplied > 0 ? line.credit : 0;
    return { ...line, cost: line.fee, creditApplied, net: line.fee - creditApplied };
  });
  const servicesTotal = services.reduce((sum, a) => sum + a.fee, 0);
  const annualRecurring = (cc?.charge ?? 0) + (gcse?.fee ?? 0) - xApplied;
  const oneOff = servicesTotal - sApplied;

  return {
    rulesVersion: PRICE_RULES_VERSION,
    ccSelection,
    cc,
    gcse,
    crossProduct: { earned: x, applied: xApplied, dropped: x > 0 && xApplied === 0 },
    serviceCredit: {
      allowance: credits.allowance,
      earned: s,
      applied: sApplied,
      dropped: s > 0 && sApplied === 0,
      remaining: credits.allowance - sApplied,
    },
    stacking,
    pendingCombinationReview,
    services,
    servicesTotal,
    annualRecurring,
    monthlyRecurring: Math.round(annualRecurring / 12),
    oneOff,
    year1Total: annualRecurring + oneOff,
    quoteReady: (!ccSelection || ccSelection.status === "licence") && Boolean(cc || gcse),
  };
}

// ── Formatting ──────────────────────────────────────────────────────────────────────────────

const wholePounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
const withPence = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: 2 });

// Pence → "£450" or "£1,167.50" (pennies only when there are some).
export function formatMoney(pence: number): string {
  return pence % 100 === 0 ? wholePounds.format(pence / 100) : withPence.format(pence / 100);
}

// Pence → a plain number of pounds for HubSpot number fields ("1167.5", "450").
export const poundsValue = (pence: number) => String(pence / 100);

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

// "10th", "25th", "49th"…
export function ordinal(n: number): string {
  const tens = n % 100;
  const suffix = tens >= 11 && tens <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th";
  return `${n}${suffix}`;
}

// Summary row label: "CPD × 2", "Live Experience · up to 100 students · 2 days", "Assembly × 2".
export function addOnLineLabel(id: AddOnId, options: AddOnOptions = {}): string {
  const a = getAddOn(id);
  if (a.pricing === "group-days") {
    return `${a.shortTitle} · ${getLiveGroup(options.groupId).label.toLowerCase()} · ${plural(clampQuantity(options.days), "day", "days")}`;
  }
  if (a.pricing === "quantity") return `${a.shortTitle} × ${clampQuantity(options.quantity)}`;
  return a.shortTitle;
}

// For the quote request's message summary:
// "CPD × 2 (£3,950); Live Experience, up to 100 students × 2 days (£3,600); Assembly × 2 (£900)".
export function addOnSummary(addOns: SelectedAddOn[]): string {
  return addOns
    .map(({ id, options = {} }) => {
      const a = getAddOn(id);
      const cost = `(${formatMoney(addOnCost(id, options))})`;
      if (a.pricing === "group-days") {
        return `${a.shortTitle}, ${getLiveGroup(options.groupId).label.toLowerCase()} × ${plural(clampQuantity(options.days), "day", "days")} ${cost}`;
      }
      if (a.pricing === "quantity") return `${a.shortTitle} × ${clampQuantity(options.quantity)} ${cost}`;
      return `${a.shortTitle} ${cost}`;
    })
    .join("; ");
}

// The detailed exclusions, for the team's HubSpot message summary only.
export const PRICING_EXCLUSIONS =
  "Working estimate. Excludes VAT/tax, OxfordAQA entry and assessment fees, OUP products, third-party charges and travel or venue costs. Your formal quote will confirm the exact scope.";

// The same note in plain English, shown on the pricing page and in the quote pop-up.
export const PRICING_ESTIMATE_NOTE =
  "This is an estimate. It doesn't include VAT, OxfordAQA exam fees, books from other suppliers or travel. We'll confirm everything in your quote.";

// The full breakdown for the HubSpot message summary (one fact per line). validUntil is for the
// team only (submitted + 30 calendar days); it isn't shown on the website.
export function quoteBreakdownLines(q: QuoteBreakdown, submittedAt: string, validUntil?: string): string[] {
  const lines = [`Pricing rules version: ${q.rulesVersion}`];
  if (q.cc) {
    lines.push(
      `Critical Curriculum: Standard licence request (${CC_MIN_UNITS}+ programmes)`,
      `CC programmes: ${q.cc.units} (${q.cc.yearGroups} year group(s) × ${q.cc.pillars} pillar(s) per year group)`,
      `CC bands: ${ccBandLines(q.cc.units)
        .map((l) => `${l.units} × ${formatMoney(l.band.rate)} = ${formatMoney(l.subtotal)}`)
        .join("; ")}`,
      `CC price: ${formatMoney(q.cc.charge)} / year · list ${formatMoney(q.cc.list)} (${formatMoney(CC_LIST_RATE)} per programme) · saving ${formatMoney(q.cc.saving)}`
    );
  }
  if (q.gcse) {
    lines.push(
      `International GCSE: ${q.gcse.students} students · band ${q.gcse.band} at ${formatMoney(q.gcse.rate)} per student · ${formatMoney(q.gcse.fee)} / year`
    );
  }
  const dropReason = q.pendingCombinationReview
    ? "more than one add-on has credit, so only the larger benefit applies pending Decision 50"
    : "only the larger benefit applies; see stacking";
  if (q.cc && q.gcse) {
    const x = q.crossProduct;
    lines.push(
      x.earned === 0
        ? `Combined benefit (X): not earned (needs ${CROSS_PRODUCT_MIN_STUDENTS}+ students)`
        : x.dropped
          ? `Combined benefit (X): ${formatMoney(x.earned)} earned, NOT applied (${dropReason})`
          : `Combined benefit (X): −${formatMoney(x.applied)} applied (conditional on the GCSE cohort being confirmed and activated)`
    );
  }
  if (q.services.length) {
    lines.push("Services:");
    for (const line of q.services) {
      lines.push(
        `  ${line.label}: fee ${formatMoney(line.fee)} · cap ${line.pct}% · ceiling ${formatMoney(line.ceiling)} · credit applied ${formatMoney(line.creditApplied)} · net ${formatMoney(line.net)}`
      );
    }
  }
  if (q.cc) {
    const sc = q.serviceCredit;
    lines.push(
      sc.dropped
        ? `Add-on credit (S): allowance ${formatMoney(sc.allowance)} · ${formatMoney(sc.earned)} earned, NOT applied (${dropReason}) · remaining ${formatMoney(sc.remaining)}`
        : `Add-on credit (S): allowance ${formatMoney(sc.allowance)} · credit used ${formatMoney(sc.applied)} · remaining ${formatMoney(sc.remaining)} (usable on eligible add-ons within 6 months of activation)`
    );
  }
  if (q.stacking) {
    const st = q.stacking;
    const result = st.outcome === "both" ? "both applied" : `only the larger applied (${q.crossProduct.dropped ? "X" : "S"} dropped)`;
    lines.push(
      st.basis === "single-line"
        ? `Stacking (single add-on line): X ${formatMoney(q.crossProduct.earned)} + S ${formatMoney(q.serviceCredit.earned)} = ${formatMoney(st.combined)} vs cap C ${formatMoney(st.cap)} (MIN of 20% of that line's fee and 15% of the CC list) → ${result}`
        : `Stacking (more than one add-on line has credit): X ${formatMoney(q.crossProduct.earned)} and S ${formatMoney(q.serviceCredit.earned)} → ${result}; no combined cap (Decision 50 pending)`
    );
  }
  lines.push(`Pending combination review (Decision 50): ${q.pendingCombinationReview ? "YES – confirm in the formal quote" : "no"}`);
  lines.push(
    `Annual (recurring): ${formatMoney(q.annualRecurring)}`,
    `One-off services: ${formatMoney(q.oneOff)}`,
    `Year 1 total: ${formatMoney(q.year1Total)}`,
    `Submitted at: ${submittedAt}`
  );
  if (validUntil) lines.push(`Price valid until: ${validUntil}`);
  lines.push(PRICING_EXCLUSIONS);
  return lines;
}

// The quote's wording, shared by the pop-up (QuoteRequestModal) and the PDF.
export const BOTH_DISCOUNT = "Discount for choosing both";
export const BOTH_DISCOUNT_NOTE = "Applied once your GCSE students are confirmed.";
export const EXTRAS_CREDIT = "Credit towards extras";
export const EXTRAS_CREDIT_NOTE = "Comes with your Critical Curriculum. Use it within 6 months of starting.";
export const PENDING_REVIEW_NOTE = "We'll confirm your discounts in your quote.";

// ---- The quote PDF ("Download your quote (PDF)" on /pricing; drawn by src/lib/quote-pdf.ts).
export interface QuoteDocumentRow {
  label: string;
  value: string;
  note?: string; // small print under the row
}

export interface QuoteDocumentSection {
  title: string;
  rows: QuoteDocumentRow[];
}

export interface QuoteDocument {
  sections: QuoteDocumentSection[];
  // The combined benefit's line, when it applies.
  discount: QuoteDocumentRow | null;
  totalPerYear: string;
  totalPerMonth: string;
  // null without extras.
  oneOffExtras: string | null;
  totalFirstYear: string;
  // The small print under the totals, as in the pop-up.
  notes: string[];
}

// A quote as the PDF shows it. Give it the pop-up's own breakdown (priceQuote with the extras), so the
// two can't show different figures. null until the quote is ready (the Critical Curriculum's
// five-programme minimum), so no PDF can be made below it. A discount the anti-stacking rule dropped
// is left out: it isn't in the totals.
export function quoteDocument(q: QuoteBreakdown): QuoteDocument | null {
  if (!q.quoteReady) return null;
  const sections: QuoteDocumentSection[] = [];
  if (q.cc) {
    sections.push({
      title: "Critical Curriculum",
      rows: [
        { label: "Year groups", value: String(q.cc.yearGroups) },
        { label: "Pillars", value: String(q.cc.pillars) },
        { label: "Programmes", value: String(q.cc.units) },
        { label: "Price", value: `${formatMoney(q.cc.charge)} / year` },
      ],
    });
  }
  if (q.gcse) {
    sections.push({
      title: "OxfordAQA International GCSE Global Skills Projects",
      rows: [
        { label: "Students", value: q.gcse.students.toLocaleString("en-GB") },
        { label: "Price per student", value: formatMoney(q.gcse.rate) },
        { label: "Price", value: `${formatMoney(q.gcse.fee)} / year` },
      ],
    });
  }
  if (q.services.length) {
    const rows: QuoteDocumentRow[] = q.services.map((s) => ({ label: s.label, value: formatMoney(s.cost) }));
    if (q.serviceCredit.applied > 0) {
      rows.push({ label: EXTRAS_CREDIT, value: `−${formatMoney(q.serviceCredit.applied)}`, note: EXTRAS_CREDIT_NOTE });
    }
    sections.push({ title: "One-off extras", rows });
  }
  return {
    sections,
    discount:
      q.crossProduct.applied > 0
        ? { label: BOTH_DISCOUNT, value: `−${formatMoney(q.crossProduct.applied)}`, note: BOTH_DISCOUNT_NOTE }
        : null,
    totalPerYear: formatMoney(q.annualRecurring),
    totalPerMonth: formatMoney(q.monthlyRecurring),
    oneOffExtras: q.services.length ? formatMoney(q.oneOff) : null,
    totalFirstYear: formatMoney(q.year1Total),
    notes: [...(q.pendingCombinationReview ? [PENDING_REVIEW_NOTE] : []), PRICING_ESTIMATE_NOTE],
  };
}

// "8billionideas-quote-2026-12-22.pdf", by the visitor's own date.
export function quoteFileName(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `8billionideas-quote-${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}.pdf`;
}
