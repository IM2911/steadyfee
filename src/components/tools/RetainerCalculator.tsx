"use client";

import { InputError, retainer, type RetainerResult } from "@/lib/calc";
import { formatMoney, formatNumber, type CurrencyCode } from "@/lib/site";
import { BigFigure, CurrencySelect, NumberField, ResultRow, ToolFrame, currencySymbol, num, useStored } from "./shared";

const DEFAULTS = { currency: "USD" as CurrencyCode, hourlyRate: "85", hoursPerMonth: "20", discountPercent: "10", months: "6", hoursUsed: "" };

export function RetainerCalculator() {
  const [s, set] = useStored("retainer", DEFAULTS);
  const update = (k: keyof typeof DEFAULTS) => (v: string) => set((p) => ({ ...p, [k]: v }));
  const sym = currencySymbol(s.currency);

  let r: RetainerResult | null = null;
  let problem = "";
  try {
    r = retainer({
      hourlyRate: num(s.hourlyRate),
      hoursPerMonth: num(s.hoursPerMonth),
      discountPercent: num(s.discountPercent),
      months: num(s.months),
      hoursUsed: s.hoursUsed.trim() ? num(s.hoursUsed) : undefined,
    });
  } catch (e) {
    problem = e instanceof InputError ? e.message : "Check the values on the left.";
  }
  const m = (v: number, d = 2) => formatMoney(v, s.currency, d);

  return (
    <ToolFrame
      form={
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Retainer inputs">
          <NumberField label="Your hourly rate" prefix={sym} value={s.hourlyRate} onChange={update("hourlyRate")} min={0} />
          <NumberField label="Hours a month" suffix="h" value={s.hoursPerMonth} onChange={update("hoursPerMonth")} min={1} max={744} />
          <NumberField label="Retainer discount" suffix="%" value={s.discountPercent} onChange={update("discountPercent")} hint="For the commitment; 0 to 50" min={0} max={50} />
          <NumberField label="Length of the deal" suffix="months" value={s.months} onChange={update("months")} min={1} max={60} />
          <NumberField label="Hours used last month" suffix="h" value={s.hoursUsed} onChange={update("hoursUsed")} hint="Optional: compare with real use" required={false} min={0} />
          <CurrencySelect value={s.currency} onChange={(c) => set((p) => ({ ...p, currency: c }))} />
        </form>
      }
      results={
        <div aria-live="polite">
          {r ? (
            <>
              <BigFigure label="Monthly retainer fee" value={m(r.monthlyFee, 0)} sub={`${formatNumber(num(s.hoursPerMonth))} hours a month, paid in advance`} />
              <div className="mt-6">
                <ResultRow label="Effective hourly rate" value={m(r.effectiveHourly)} />
                <ResultRow label="Value of the deal" value={m(r.contractValue, 0)} note={`${s.months} months`} />
                {r.realisedHourly !== null && r.unusedHours !== null && (
                  <>
                    <ResultRow label="Real hourly rate last month" value={m(r.realisedHourly)} note="Fee ÷ hours used" />
                    <ResultRow label={r.unusedHours >= 0 ? "Hours not used" : "Hours over the retainer"} value={formatNumber(Math.abs(r.unusedHours), 1)} />
                  </>
                )}
              </div>
            </>
          ) : (
            <p className="rounded-[12px] border border-line bg-white p-5 text-[15px]">{problem}</p>
          )}
        </div>
      }
    />
  );
}
