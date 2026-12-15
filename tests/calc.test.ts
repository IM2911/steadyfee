import { describe, expect, it } from "vitest";
import { convertRate, freelanceRate, InputError, marginMarkup, marginToMarkup, markupToMargin, parseAmount, retainer, totals } from "@/lib/calc";

describe("freelanceRate", () => {
  const base = { targetIncome: 50000, annualExpenses: 6000, taxRate: 30, weeksOff: 6, hoursPerWeek: 40, billablePercent: 60, hoursPerDay: 8 };

  it("grosses up for tax, adds costs and divides by billable hours", () => {
    const r = freelanceRate(base);
    expect(r.workingWeeks).toBe(46);
    expect(r.billableHoursPerYear).toBeCloseTo(1104, 6); // 46 × 40 × 0.6
    expect(r.requiredRevenue).toBeCloseTo(50000 / 0.7 + 6000, 6); // 77,428.57
    expect(r.hourlyRate).toBeCloseTo(77428.5714 / 1104, 3); // ≈ 70.13
    expect(r.dayRate).toBeCloseTo(r.hourlyRate * 8, 6);
    expect(r.monthlyRevenue).toBeCloseTo(r.requiredRevenue / 12, 6);
  });

  it("with no tax and no costs is the plain division", () => {
    const r = freelanceRate({ ...base, taxRate: 0, annualExpenses: 0, billablePercent: 100 });
    expect(r.hourlyRate).toBeCloseTo(50000 / 1840, 6);
  });

  it("rejects impossible input", () => {
    expect(() => freelanceRate({ ...base, hoursPerWeek: 0 })).toThrow(InputError);
    expect(() => freelanceRate({ ...base, taxRate: 95 })).toThrow(InputError);
    expect(() => freelanceRate({ ...base, weeksOff: 52 })).toThrow(InputError);
    expect(() => freelanceRate({ ...base, targetIncome: Number.NaN })).toThrow(InputError);
  });
});

describe("totals", () => {
  const items = [
    { description: "Design", quantity: 10, unitPrice: 80 },
    { description: "Licence", quantity: 1, unitPrice: 200 },
  ];

  it("sums lines, then discount, contingency and tax in that order", () => {
    const t = totals(items, { discountPercent: 10, contingencyPercent: 10, taxPercent: 20 });
    expect(t.subtotal).toBe(1000);
    expect(t.discount).toBe(100);
    expect(t.contingency).toBeCloseTo(90, 9);
    expect(t.taxable).toBeCloseTo(990, 9);
    expect(t.tax).toBeCloseTo(198, 9);
    expect(t.total).toBeCloseTo(1188, 9);
  });

  it("treats blank quantities as zero and handles no items", () => {
    expect(totals([{ description: "", quantity: Number.NaN, unitPrice: 50 }]).total).toBe(0);
    expect(totals([]).total).toBe(0);
  });
});

describe("marginMarkup", () => {
  it("cost and price", () => {
    const r = marginMarkup("cost-price", 60, 100);
    expect(r.profit).toBe(40);
    expect(r.margin).toBe(40);
    expect(r.markup).toBeCloseTo(66.6667, 3);
  });
  it("cost and margin gives the price", () => {
    expect(marginMarkup("cost-margin", 60, 40).price).toBeCloseTo(100, 9);
  });
  it("cost and markup gives the price", () => {
    expect(marginMarkup("cost-markup", 60, 50).price).toBe(90);
  });
  it("price and margin gives the cost", () => {
    expect(marginMarkup("price-margin", 100, 25).cost).toBe(75);
  });
  it("converts between the two", () => {
    expect(marginToMarkup(40)).toBeCloseTo(66.6667, 3);
    expect(markupToMargin(50)).toBeCloseTo(33.3333, 3);
    expect(() => marginMarkup("cost-margin", 10, 100)).toThrow(InputError);
  });
});

describe("retainer", () => {
  it("applies the discount and compares with hours used", () => {
    const r = retainer({ hourlyRate: 80, hoursPerMonth: 20, discountPercent: 10, months: 6, hoursUsed: 16 });
    expect(r.monthlyFee).toBe(1440);
    expect(r.effectiveHourly).toBe(72);
    expect(r.contractValue).toBe(8640);
    expect(r.realisedHourly).toBe(90);
    expect(r.unusedHours).toBe(4);
  });
  it("leaves the comparison empty without hours used", () => {
    const r = retainer({ hourlyRate: 80, hoursPerMonth: 20, discountPercent: 0, months: 1 });
    expect(r.realisedHourly).toBeNull();
  });
});

describe("convertRate", () => {
  it("converts a day rate to every period", () => {
    const r = convertRate({ amount: 400, from: "day", hoursPerDay: 8, daysPerWeek: 5, weeksPerYear: 46 });
    expect(r.hour).toBe(50);
    expect(r.week).toBe(2000);
    expect(r.year).toBe(92000);
    expect(r.month).toBeCloseTo(92000 / 12, 9);
  });
});

describe("parseAmount", () => {
  it.each([
    ["1,250.50", 1250.5],
    ["1.250,50", 1250.5],
    ["12,5", 12.5],
    ["  80 ", 80],
    ["1 250", 1250],
    [".5", 0.5],
  ])("%s → %d", (raw, n) => expect(parseAmount(raw)).toBe(n));
  it.each(["", "abc", "1,2,3", "12a"])("%s is not a number", (raw) => expect(parseAmount(raw)).toBeNaN());
});
