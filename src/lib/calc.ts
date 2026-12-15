/**
 * Pure pricing maths for the Steadyfee tools. No I/O, no rounding until display,
 * so every function is easy to test (tests/calc.test.ts).
 */

export class InputError extends Error {}

function need(name: string, value: number, { min = 0, max = Number.POSITIVE_INFINITY, allowZero = true } = {}) {
  if (!Number.isFinite(value)) throw new InputError(`${name} must be a number.`);
  if (value < min || (!allowZero && value === 0)) throw new InputError(`${name} must be ${allowZero ? "at least" : "more than"} ${min}.`);
  if (value > max) throw new InputError(`${name} must be at most ${max}.`);
}

/* ---------------- Freelance rate ---------------- */

export interface RateInput {
  /** What you want to keep in a year after tax and business costs. */
  targetIncome: number;
  /** Business costs a year: software, equipment, insurance, accountant, coworking. */
  annualExpenses: number;
  /** Share of profit to set aside for income tax and social contributions, 0–90 %. */
  taxRate: number;
  /** Weeks a year you do not work: holidays, public holidays, sick days, training. */
  weeksOff: number;
  /** Hours a week you work in total. */
  hoursPerWeek: number;
  /** Share of those hours you can bill to clients, 1–100 %. */
  billablePercent: number;
  /** Hours in the working day used for the day rate. */
  hoursPerDay: number;
}

export interface RateResult {
  workingWeeks: number;
  billableHoursPerYear: number;
  /** Revenue needed before tax and costs. */
  requiredRevenue: number;
  hourlyRate: number;
  dayRate: number;
  /** Average revenue needed per calendar month. */
  monthlyRevenue: number;
}

export function freelanceRate(i: RateInput): RateResult {
  need("Target income", i.targetIncome);
  need("Business costs", i.annualExpenses);
  need("Tax set-aside", i.taxRate, { max: 90 });
  need("Weeks off", i.weeksOff, { max: 51 });
  need("Hours a week", i.hoursPerWeek, { min: 0, max: 100, allowZero: false });
  need("Billable share", i.billablePercent, { min: 0, max: 100, allowZero: false });
  need("Hours in a day", i.hoursPerDay, { min: 0, max: 24, allowZero: false });

  const workingWeeks = 52 - i.weeksOff;
  const billableHoursPerYear = workingWeeks * i.hoursPerWeek * (i.billablePercent / 100);
  if (billableHoursPerYear <= 0) throw new InputError("With these weeks and hours there are no billable hours left.");
  // Tax is taken from profit (revenue minus costs), so profit = target ÷ (1 − tax).
  const profitBeforeTax = i.targetIncome / (1 - i.taxRate / 100);
  const requiredRevenue = profitBeforeTax + i.annualExpenses;
  const hourlyRate = requiredRevenue / billableHoursPerYear;
  return {
    workingWeeks,
    billableHoursPerYear,
    requiredRevenue,
    hourlyRate,
    dayRate: hourlyRate * i.hoursPerDay,
    monthlyRevenue: requiredRevenue / 12,
  };
}

/* ---------------- Line items: quotes and invoices ---------------- */

export interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Totals {
  subtotal: number;
  discount: number;
  contingency: number;
  taxable: number;
  tax: number;
  total: number;
}

export interface TotalsOptions {
  /** Percentage discount on the subtotal, 0–100. */
  discountPercent?: number;
  /** Percentage added for risk and unknowns (quotes), 0–100. */
  contingencyPercent?: number;
  /** Sales tax / VAT / GST percentage, 0–100. */
  taxPercent?: number;
}

export function lineTotal(item: LineItem): number {
  return (Number.isFinite(item.quantity) ? item.quantity : 0) * (Number.isFinite(item.unitPrice) ? item.unitPrice : 0);
}

export function totals(items: LineItem[], o: TotalsOptions = {}): Totals {
  const discountPercent = o.discountPercent ?? 0;
  const contingencyPercent = o.contingencyPercent ?? 0;
  const taxPercent = o.taxPercent ?? 0;
  need("Discount", discountPercent, { max: 100 });
  need("Contingency", contingencyPercent, { max: 100 });
  need("Tax", taxPercent, { max: 100 });
  const subtotal = items.reduce((sum, it) => sum + lineTotal(it), 0);
  const discount = subtotal * (discountPercent / 100);
  const contingency = (subtotal - discount) * (contingencyPercent / 100);
  const taxable = subtotal - discount + contingency;
  const tax = taxable * (taxPercent / 100);
  return { subtotal, discount, contingency, taxable, tax, total: taxable + tax };
}

/* ---------------- Margin and markup ---------------- */

export type MarginMode = "cost-price" | "cost-margin" | "cost-markup" | "price-margin";

export interface MarginResult {
  cost: number;
  price: number;
  profit: number;
  /** Profit as a share of the price, %. */
  margin: number;
  /** Profit as a share of the cost, %. */
  markup: number;
}

function fromCostPrice(cost: number, price: number): MarginResult {
  const profit = price - cost;
  return { cost, price, profit, margin: price === 0 ? 0 : (profit / price) * 100, markup: cost === 0 ? 0 : (profit / cost) * 100 };
}

export function marginMarkup(mode: MarginMode, a: number, b: number): MarginResult {
  switch (mode) {
    case "cost-price":
      need("Cost", a);
      need("Price", b, { allowZero: false });
      return fromCostPrice(a, b);
    case "cost-margin":
      need("Cost", a);
      need("Margin", b, { min: 0, max: 99.99 });
      return fromCostPrice(a, a / (1 - b / 100));
    case "cost-markup":
      need("Cost", a);
      need("Markup", b);
      return fromCostPrice(a, a * (1 + b / 100));
    case "price-margin":
      need("Price", a, { allowZero: false });
      need("Margin", b, { max: 100 });
      return fromCostPrice(a * (1 - b / 100), a);
  }
}

/** Markup that gives a margin, and the other way round. */
export const marginToMarkup = (margin: number) => (margin >= 100 ? Number.POSITIVE_INFINITY : (margin / (100 - margin)) * 100);
export const markupToMargin = (markup: number) => (markup / (100 + markup)) * 100;

/* ---------------- Retainer ---------------- */

export interface RetainerInput {
  hourlyRate: number;
  hoursPerMonth: number;
  /** Discount for the commitment, 0–50 %. */
  discountPercent: number;
  /** Months in the agreement. */
  months: number;
  /** Hours the client actually used last month, to compare (optional). */
  hoursUsed?: number;
}

export interface RetainerResult {
  monthlyFee: number;
  effectiveHourly: number;
  contractValue: number;
  /** Fee ÷ hours actually used, when hoursUsed is given. */
  realisedHourly: number | null;
  /** Hours left unused (negative = over the retainer). */
  unusedHours: number | null;
}

export function retainer(i: RetainerInput): RetainerResult {
  need("Hourly rate", i.hourlyRate);
  need("Hours a month", i.hoursPerMonth, { allowZero: false, max: 744 });
  need("Discount", i.discountPercent, { max: 50 });
  need("Months", i.months, { min: 1, max: 60 });
  const monthlyFee = i.hourlyRate * i.hoursPerMonth * (1 - i.discountPercent / 100);
  const used = i.hoursUsed;
  const hasUsed = used !== undefined && Number.isFinite(used) && used > 0;
  return {
    monthlyFee,
    effectiveHourly: monthlyFee / i.hoursPerMonth,
    contractValue: monthlyFee * i.months,
    realisedHourly: hasUsed ? monthlyFee / (used as number) : null,
    unusedHours: hasUsed ? i.hoursPerMonth - (used as number) : null,
  };
}

/* ---------------- Rate converter ---------------- */

export interface ConvertInput {
  amount: number;
  from: "hour" | "day" | "week" | "month" | "year";
  hoursPerDay: number;
  daysPerWeek: number;
  /** Billable weeks a year. */
  weeksPerYear: number;
}

export interface ConvertResult {
  hour: number;
  day: number;
  week: number;
  month: number;
  year: number;
}

export function convertRate(i: ConvertInput): ConvertResult {
  need("Amount", i.amount);
  need("Hours a day", i.hoursPerDay, { allowZero: false, max: 24 });
  need("Days a week", i.daysPerWeek, { allowZero: false, max: 7 });
  need("Weeks a year", i.weeksPerYear, { allowZero: false, max: 52 });
  const hoursPer = { hour: 1, day: i.hoursPerDay, week: i.hoursPerDay * i.daysPerWeek, year: i.hoursPerDay * i.daysPerWeek * i.weeksPerYear, month: 0 };
  hoursPer.month = hoursPer.year / 12;
  const hourly = i.amount / hoursPer[i.from];
  return { hour: hourly, day: hourly * hoursPer.day, week: hourly * hoursPer.week, month: hourly * hoursPer.month, year: hourly * hoursPer.year };
}

/* ---------------- Number input ---------------- */

/** Reads "1,250.50", "1 250,5" or "12.5" as a number; returns NaN for anything else. */
export function parseAmount(raw: string): number {
  const s = raw.trim().replace(/\s/g, "");
  if (s === "") return Number.NaN;
  let normal = s;
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) normal = s.replace(/,/g, "");
  else if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) normal = s.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d+,\d+$/.test(s)) normal = s.replace(",", ".");
  return /^-?\d*\.?\d+$/.test(normal) ? Number(normal) : Number.NaN;
}
