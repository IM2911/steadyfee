"use client";

import { useId } from "react";
import { convertRate, InputError, type ConvertInput, type ConvertResult } from "@/lib/calc";
import { formatMoney, type CurrencyCode } from "@/lib/site";
import { CurrencySelect, NumberField, ResultRow, ToolFrame, currencySymbol, num, useStored } from "./shared";

const PERIODS: { id: ConvertInput["from"]; label: string }[] = [
  { id: "hour", label: "Hourly" },
  { id: "day", label: "Daily" },
  { id: "week", label: "Weekly" },
  { id: "month", label: "Monthly" },
  { id: "year", label: "Yearly" },
];

const DEFAULTS = { currency: "USD" as CurrencyCode, amount: "500", from: "day" as ConvertInput["from"], hoursPerDay: "8", daysPerWeek: "5", weeksPerYear: "46" };

export function RateConverter() {
  const [s, set] = useStored("convert", DEFAULTS);
  const id = useId();
  const update = (k: keyof typeof DEFAULTS) => (v: string) => set((p) => ({ ...p, [k]: v }));

  let r: ConvertResult | null = null;
  let problem = "";
  try {
    r = convertRate({ amount: num(s.amount), from: s.from, hoursPerDay: num(s.hoursPerDay), daysPerWeek: num(s.daysPerWeek), weeksPerYear: num(s.weeksPerYear) });
  } catch (e) {
    problem = e instanceof InputError ? e.message : "Check the values on the left.";
  }
  const m = (v: number) => formatMoney(v, s.currency);

  return (
    <ToolFrame
      form={
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Converter inputs">
          <NumberField label="Rate" prefix={currencySymbol(s.currency)} value={s.amount} onChange={update("amount")} min={0} />
          <div className="field">
            <label htmlFor={`${id}-from`}>Rate is</label>
            <select id={`${id}-from`} className="input" value={s.from} onChange={(e) => set((p) => ({ ...p, from: e.target.value as ConvertInput["from"] }))}>
              {PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <NumberField label="Hours a day" suffix="h" value={s.hoursPerDay} onChange={update("hoursPerDay")} min={1} max={24} />
          <NumberField label="Days a week" suffix="days" value={s.daysPerWeek} onChange={update("daysPerWeek")} min={1} max={7} />
          <NumberField label="Weeks a year" suffix="weeks" value={s.weeksPerYear} onChange={update("weeksPerYear")} hint="Weeks you actually bill: 52 minus time off" min={1} max={52} />
          <CurrencySelect value={s.currency} onChange={(c) => set((p) => ({ ...p, currency: c }))} />
        </form>
      }
      results={
        <div aria-live="polite">
          {r ? (
            <div>
              {PERIODS.map((p) => (
                <ResultRow key={p.id} label={p.label} value={m(r[p.id])} strong={p.id === s.from} />
              ))}
              <p className="mt-6 text-[14px] leading-relaxed text-ink-muted">A month is a twelfth of the year, so it already counts your weeks off.</p>
            </div>
          ) : (
            <p className="rounded-[12px] border border-line bg-white p-5 text-[15px]">{problem}</p>
          )}
        </div>
      }
    />
  );
}
