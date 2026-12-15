"use client";

import { freelanceRate, InputError, type RateResult } from "@/lib/calc";
import { formatMoney, formatNumber, type CurrencyCode } from "@/lib/site";
import { BigFigure, CurrencySelect, NumberField, ResultRow, ToolFrame, currencySymbol, num, useStored } from "./shared";

const DEFAULTS = {
  currency: "USD" as CurrencyCode,
  targetIncome: "60,000",
  annualExpenses: "6,000",
  taxRate: "28",
  weeksOff: "7",
  hoursPerWeek: "40",
  billablePercent: "60",
  hoursPerDay: "8",
};

export function RateCalculator() {
  const [s, set] = useStored("rate", DEFAULTS);
  const update = (k: keyof typeof DEFAULTS) => (v: string) => set((p) => ({ ...p, [k]: v }));
  const sym = currencySymbol(s.currency);

  let result: RateResult | null = null;
  let problem = "";
  try {
    result = freelanceRate({
      targetIncome: num(s.targetIncome),
      annualExpenses: num(s.annualExpenses),
      taxRate: num(s.taxRate),
      weeksOff: num(s.weeksOff),
      hoursPerWeek: num(s.hoursPerWeek),
      billablePercent: num(s.billablePercent),
      hoursPerDay: num(s.hoursPerDay),
    });
  } catch (e) {
    problem = e instanceof InputError ? e.message : "Check the values on the left.";
  }
  const m = (v: number, d = 2) => formatMoney(v, s.currency, d);

  return (
    <ToolFrame
      form={
        <form className="grid gap-6" onSubmit={(e) => e.preventDefault()} aria-label="Rate inputs">
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="label mb-3">Money</legend>
            <NumberField label="Income you want to keep" prefix={sym} value={s.targetIncome} onChange={update("targetIncome")} hint="A year, after tax and business costs" min={0} />
            <NumberField label="Business costs" prefix={sym} value={s.annualExpenses} onChange={update("annualExpenses")} hint="A year: software, gear, insurance, accountant" min={0} />
            <NumberField label="Tax set-aside" suffix="%" value={s.taxRate} onChange={update("taxRate")} hint="Share of profit for income tax and contributions" min={0} max={90} />
            <CurrencySelect value={s.currency} onChange={(c) => set((p) => ({ ...p, currency: c }))} />
          </fieldset>
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="label mb-3">Time</legend>
            <NumberField label="Weeks off" suffix="weeks" value={s.weeksOff} onChange={update("weeksOff")} hint="Holidays, public holidays, sick days, training" min={0} max={51} />
            <NumberField label="Hours a week" suffix="h" value={s.hoursPerWeek} onChange={update("hoursPerWeek")} hint="Everything: client work, admin, sales" min={1} max={100} />
            <NumberField label="Billable share" suffix="%" value={s.billablePercent} onChange={update("billablePercent")} hint="Hours you can charge a client for" min={1} max={100} />
            <NumberField label="Hours in a day rate" suffix="h" value={s.hoursPerDay} onChange={update("hoursPerDay")} hint="Usually 7.5 or 8" min={1} max={24} />
          </fieldset>
          <button type="button" className="btn btn-secondary justify-self-start" onClick={() => set(DEFAULTS)}>
            Reset the example
          </button>
        </form>
      }
      results={
        <div aria-live="polite">
          {result ? (
            <>
              <BigFigure label="Minimum hourly rate" value={m(result.hourlyRate)} sub={`Day rate ${m(result.dayRate, 0)} for ${s.hoursPerDay} hours`} />
              <div className="mt-6">
                <ResultRow label="Revenue you need a year" value={m(result.requiredRevenue, 0)} note="Before tax and costs" />
                <ResultRow label="Average a month" value={m(result.monthlyRevenue, 0)} />
                <ResultRow label="Working weeks" value={formatNumber(result.workingWeeks)} />
                <ResultRow label="Billable hours a year" value={formatNumber(result.billableHoursPerYear)} />
                <ResultRow label="Billable hours a week" value={formatNumber(result.billableHoursPerYear / result.workingWeeks, 1)} />
              </div>
              <p className="mt-6 text-[14px] leading-relaxed text-ink-muted">
                This is the floor: the least you can charge and still reach your income. Your market rate may be higher. Tax set-aside is a rough share, not tax advice.
              </p>
            </>
          ) : (
            <p className="rounded-[12px] border border-line bg-white p-5 text-[15px]">{problem}</p>
          )}
        </div>
      }
    />
  );
}
