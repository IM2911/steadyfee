"use client";

import { useId } from "react";
import { InputError, marginMarkup, type MarginMode, type MarginResult } from "@/lib/calc";
import { formatMoney, formatNumber, type CurrencyCode } from "@/lib/site";
import { BigFigure, CurrencySelect, NumberField, ResultRow, ToolFrame, currencySymbol, num, useStored } from "./shared";

const MODES: { id: MarginMode; label: string; a: string; b: string; bPct: boolean }[] = [
  { id: "cost-price", label: "Cost and price", a: "Cost", b: "Price", bPct: false },
  { id: "cost-margin", label: "Cost and target margin", a: "Cost", b: "Margin", bPct: true },
  { id: "cost-markup", label: "Cost and markup", a: "Cost", b: "Markup", bPct: true },
  { id: "price-margin", label: "Price and margin", a: "Price", b: "Margin", bPct: true },
];

const DEFAULTS = { currency: "USD" as CurrencyCode, mode: "cost-price" as MarginMode, a: "600", b: "1,000" };

export function MarginCalculator() {
  const [s, set] = useStored("margin", DEFAULTS);
  const id = useId();
  const mode = MODES.find((m) => m.id === s.mode) ?? MODES[0];
  const sym = currencySymbol(s.currency);

  let r: MarginResult | null = null;
  let problem = "";
  try {
    r = marginMarkup(mode.id, num(s.a), num(s.b));
  } catch (e) {
    problem = e instanceof InputError ? e.message : "Check the values on the left.";
  }
  const m = (v: number) => formatMoney(v, s.currency);

  return (
    <ToolFrame
      form={
        <form className="grid gap-6" onSubmit={(e) => e.preventDefault()} aria-label="Margin inputs">
          <fieldset>
            <legend className="field-label mb-3 text-[14px] font-medium">What you know</legend>
            <div className="grid gap-2 sm:grid-cols-2" role="radiogroup">
              {MODES.map((opt) => (
                <label key={opt.id} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-[8px] border px-3 ${opt.id === mode.id ? "border-ink" : "border-line-strong"}`}>
                  <input type="radio" name={`${id}-mode`} value={opt.id} checked={opt.id === mode.id} onChange={() => set((p) => ({ ...p, mode: opt.id, b: opt.bPct ? "40" : "1,000" }))} className="accent-[#232323]" />
                  <span className="text-[15px]">{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label={mode.a} prefix={sym} value={s.a} onChange={(v) => set((p) => ({ ...p, a: v }))} min={0} />
            <NumberField label={mode.b} prefix={mode.bPct ? undefined : sym} suffix={mode.bPct ? "%" : undefined} value={s.b} onChange={(v) => set((p) => ({ ...p, b: v }))} min={0} />
            <CurrencySelect value={s.currency} onChange={(c) => set((p) => ({ ...p, currency: c }))} />
          </div>
        </form>
      }
      results={
        <div aria-live="polite">
          {r ? (
            <>
              <BigFigure label="Margin" value={`${formatNumber(r.margin, 1)}%`} sub={`Markup ${formatNumber(r.markup, 1)}%`} />
              <div className="mt-6">
                <ResultRow label="Cost" value={m(r.cost)} />
                <ResultRow label="Price" value={m(r.price)} />
                <ResultRow label="Profit" value={m(r.profit)} strong />
                <ResultRow label="Margin" value={`${formatNumber(r.margin, 2)}%`} note="Profit ÷ price" />
                <ResultRow label="Markup" value={`${formatNumber(r.markup, 2)}%`} note="Profit ÷ cost" />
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
