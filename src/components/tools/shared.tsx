"use client";

import { useEffect, useId, useState } from "react";
import { parseAmount } from "@/lib/calc";
import { CURRENCIES, type CurrencyCode } from "@/lib/site";

/** State mirrored to localStorage under "steadyfee:<key>". Reads after mount, so the static HTML stays stable. */
export function useStored<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(`steadyfee:${key}`);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring saved input once after mount
      if (raw) setValue({ ...(initial as object), ...JSON.parse(raw) } as T);
    } catch {
      /* private mode or bad JSON: keep the defaults */
    }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read once
  }, [key]);
  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(`steadyfee:${key}`, JSON.stringify(value));
    } catch {
      /* storage full or blocked: the tool still works */
    }
  }, [key, value, loaded]);
  return [value, setValue, loaded];
}

export function clearStored(key: string) {
  try {
    window.localStorage.removeItem(`steadyfee:${key}`);
  } catch {
    /* nothing to clear */
  }
}

/** A text field that accepts "1,250.50", "1.250,50" or "12,5" and shows its error under it. */
export function NumberField({
  label,
  value,
  onChange,
  suffix,
  prefix,
  hint,
  min,
  max,
  required = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
  prefix?: string;
  hint?: string;
  min?: number;
  max?: number;
  required?: boolean;
}) {
  const id = useId();
  const n = parseAmount(value);
  let error = "";
  if (value.trim() === "") error = required ? `Enter ${label.toLowerCase()}.` : "";
  else if (Number.isNaN(n)) error = `Write ${label.toLowerCase()} as a number, like 1,250 or 12.5.`;
  else if (min !== undefined && n < min) error = `${label} can't be less than ${min}.`;
  else if (max !== undefined && n > max) error = `${label} can't be more than ${max}.`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="relative flex items-center">
        {prefix && <span className="pointer-events-none absolute left-3 text-ink-muted">{prefix}</span>}
        <input
          id={id}
          className="input"
          style={{ paddingLeft: prefix ? `${12 + prefix.length * 9}px` : undefined, paddingRight: suffix ? `${16 + suffix.length * 8}px` : undefined }}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        />
        {suffix && <span className="pointer-events-none absolute right-3 text-sm text-ink-muted">{suffix}</span>}
      </div>
      {error ? (
        <p id={`${id}-err`} className="error">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="hint">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function CurrencySelect({ value, onChange }: { value: CurrencyCode; onChange: (c: CurrencyCode) => void }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>Currency</label>
      <select id={id} className="input" value={value} onChange={(e) => onChange(e.target.value as CurrencyCode)}>
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code} · {c.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function currencySymbol(code: CurrencyCode): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? "";
}

/** Reads a field: NaN for blank or bad input (the tool then shows "–"). */
export const num = (v: string) => parseAmount(v);

/** A results row: label left, value right in tabular figures. */
export function ResultRow({ label, value, strong = false, note }: { label: string; value: string; strong?: boolean; note?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-0">
      <span className="text-[15px] text-ink-muted">
        {label}
        {note && <span className="block text-[13px]">{note}</span>}
      </span>
      <span className={`tabular text-right ${strong ? "text-xl font-medium" : "text-base"}`}>{value}</span>
    </div>
  );
}

/** The big headline figure of a result panel. */
export function BigFigure({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-[12px] bg-mint px-5 py-4 text-ink">
      <p className="text-[13px] font-medium">{label}</p>
      <p className="tabular mt-1 text-[40px] leading-none tracking-tight sm:text-[48px]" aria-live="polite">
        {value}
      </p>
      {sub && <p className="mt-2 text-[14px]">{sub}</p>}
    </div>
  );
}

/** The two-column tool frame: inputs left, results right; one column on a phone. */
export function ToolFrame({ form, results }: { form: React.ReactNode; results: React.ReactNode }) {
  return (
    <div className="card grid overflow-hidden lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="p-5 sm:p-8">{form}</div>
      <div className="border-t border-line bg-surface p-5 sm:p-8 lg:border-l lg:border-t-0">{results}</div>
    </div>
  );
}
