"use client";

import { useId } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { lineTotal, totals, type LineItem } from "@/lib/calc";
import { formatMoney, type CurrencyCode } from "@/lib/site";
import { CurrencySelect, NumberField, clearStored, num, useStored } from "./shared";

type Kind = "invoice" | "quote";

interface Row {
  description: string;
  quantity: string;
  unitPrice: string;
}

interface Doc {
  currency: CurrencyCode;
  number: string;
  issueDate: string;
  dueDays: string;
  fromName: string;
  fromDetails: string;
  toName: string;
  toDetails: string;
  rows: Row[];
  discountPercent: string;
  contingencyPercent: string;
  taxLabel: string;
  taxPercent: string;
  notes: string;
}

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime()) || !Number.isFinite(days)) return "";
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function longDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

const DEFAULTS: Record<Kind, Doc> = {
  invoice: {
    currency: "USD",
    number: "INV-001",
    issueDate: "",
    dueDays: "14",
    fromName: "",
    fromDetails: "",
    toName: "",
    toDetails: "",
    rows: [
      { description: "Website design: home and four inner pages", quantity: "32", unitPrice: "75" },
      { description: "Copy editing", quantity: "6", unitPrice: "60" },
    ],
    discountPercent: "0",
    contingencyPercent: "0",
    taxLabel: "Tax",
    taxPercent: "0",
    notes: "Payment by bank transfer within 14 days. Please quote the invoice number.",
  },
  quote: {
    currency: "USD",
    number: "Q-001",
    issueDate: "",
    dueDays: "30",
    fromName: "",
    fromDetails: "",
    toName: "",
    toDetails: "",
    rows: [
      { description: "Discovery workshop and brief", quantity: "6", unitPrice: "80" },
      { description: "Design: three page templates", quantity: "24", unitPrice: "80" },
      { description: "Build and launch", quantity: "30", unitPrice: "80" },
      { description: "Stock photography licence", quantity: "1", unitPrice: "180" },
    ],
    discountPercent: "0",
    contingencyPercent: "10",
    taxLabel: "Tax",
    taxPercent: "0",
    notes: "50% deposit to book the work, the rest on delivery. Two rounds of changes included; further changes at the hourly rate.",
  },
};

function TextField({ label, value, onChange, placeholder, type = "text", multiline = false }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; multiline?: boolean }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea id={id} className="input" rows={3} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} className="input" type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

export function DocumentBuilder({ kind }: { kind: Kind }) {
  const [d, set, loaded] = useStored<Doc>(kind, DEFAULTS[kind]);
  const isQuote = kind === "quote";
  const title = isQuote ? "Quote" : "Invoice";
  const issue = d.issueDate || today();
  const upd = <K extends keyof Doc>(k: K) => (v: Doc[K]) => set((p) => ({ ...p, [k]: v }));
  const updRow = (i: number, k: keyof Row) => (v: string) => set((p) => ({ ...p, rows: p.rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)) }));

  const items: LineItem[] = d.rows.map((r) => ({ description: r.description, quantity: num(r.quantity), unitPrice: num(r.unitPrice) }));
  const pct = (v: string) => {
    const n = num(v);
    return Number.isFinite(n) ? Math.min(Math.max(n, 0), 100) : 0;
  };
  const t = totals(items, { discountPercent: pct(d.discountPercent), contingencyPercent: isQuote ? pct(d.contingencyPercent) : 0, taxPercent: pct(d.taxPercent) });
  const m = (v: number) => formatMoney(v, d.currency);
  const dueLabel = addDays(issue, num(d.dueDays));

  const startNew = () => {
    const next = d.number.replace(/(\d+)(?!.*\d)/, (n) => String(Number(n) + 1).padStart(n.length, "0"));
    set((p) => ({ ...p, number: next === p.number ? `${p.number}-2` : next, issueDate: "", toName: "", toDetails: "", rows: [{ description: "", quantity: "1", unitPrice: "" }] }));
  };

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* The editor: never printed */}
      <form className="no-print card grid content-start gap-6 p-5 sm:p-8" onSubmit={(e) => e.preventDefault()} aria-label={`${title} details`}>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label={`${title} number`} value={d.number} onChange={upd("number")} />
          <TextField label="Date" type="date" value={issue} onChange={upd("issueDate")} />
          <NumberField label={isQuote ? "Valid for" : "Payment due in"} suffix="days" value={d.dueDays} onChange={upd("dueDays")} min={0} max={365} />
          <CurrencySelect value={d.currency} onChange={upd("currency")} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="From: your name or business" value={d.fromName} onChange={upd("fromName")} placeholder="Your name" />
          <TextField label="To: client" value={d.toName} onChange={upd("toName")} placeholder="Client or company" />
          <TextField label="Your address, email, tax ID" value={d.fromDetails} onChange={upd("fromDetails")} multiline />
          <TextField label="Client address and tax ID" value={d.toDetails} onChange={upd("toDetails")} multiline />
        </div>

        <fieldset className="grid gap-3">
          <legend className="mb-1 text-[14px] font-medium">Line items</legend>
          {d.rows.map((r, i) => (
            <div key={i} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 rounded-[12px] border border-line p-3">
              <div className="grid grid-cols-2 gap-2">
                <input aria-label={`Item ${i + 1} description`} className="input col-span-2" value={r.description} placeholder="What you did" onChange={(e) => updRow(i, "description")(e.target.value)} />
                <input aria-label={`Item ${i + 1} quantity or hours`} className="input" inputMode="decimal" value={r.quantity} onChange={(e) => updRow(i, "quantity")(e.target.value)} />
                <input aria-label={`Item ${i + 1} price per unit`} className="input" inputMode="decimal" value={r.unitPrice} placeholder="Price" onChange={(e) => updRow(i, "unitPrice")(e.target.value)} />
              </div>
              <button type="button" className="flex size-11 items-center justify-center rounded-[8px] text-ink-muted hover:bg-surface hover:text-ink" aria-label={`Remove item ${i + 1}`} onClick={() => set((p) => ({ ...p, rows: p.rows.filter((_, j) => j !== i) }))}>
                <Trash2 className="size-4" aria-hidden />
              </button>
            </div>
          ))}
          <p className="hint">Quantity can be hours, days or units; price is per unit.</p>
          <button type="button" className="btn btn-secondary justify-self-start" onClick={() => set((p) => ({ ...p, rows: [...p.rows, { description: "", quantity: "1", unitPrice: "" }] }))}>
            <Plus className="size-4" aria-hidden /> Add a line
          </button>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Discount" suffix="%" value={d.discountPercent} onChange={upd("discountPercent")} min={0} max={100} />
          {isQuote && <NumberField label="Contingency" suffix="%" value={d.contingencyPercent} onChange={upd("contingencyPercent")} hint="For unknowns; often 10 to 20" min={0} max={100} />}
          <TextField label="Tax name" value={d.taxLabel} onChange={upd("taxLabel")} placeholder="VAT, GST, Sales tax" />
          <NumberField label="Tax rate" suffix="%" value={d.taxPercent} onChange={upd("taxPercent")} hint="0 if you don't charge tax" min={0} max={100} />
        </div>
        <TextField label={isQuote ? "Terms" : "Payment details and notes"} value={d.notes} onChange={upd("notes")} multiline />

        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Printer className="size-4" aria-hidden /> Print or save as PDF
          </button>
          <button type="button" className="btn btn-secondary" onClick={startNew}>
            Start the next {kind}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              clearStored(kind);
              set(DEFAULTS[kind]);
            }}
          >
            Clear all
          </button>
        </div>
        <p className="hint">{loaded ? `Saved in this browser only. Nothing is sent to us.` : "Loading what you saved in this browser."}</p>
      </form>

      {/* The sheet: what prints */}
      <article className="print-sheet card self-start p-6 text-[14px] leading-relaxed sm:p-10" aria-label={`${title} preview`}>
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="text-[32px] leading-none tracking-tight">{title}</p>
            <p className="tabular mt-2 text-ink-muted">{d.number}</p>
          </div>
          <div className="text-right">
            <p className="font-medium">{d.fromName || "Your name"}</p>
            <p className="whitespace-pre-line text-ink-muted">{d.fromDetails}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div>
            <p className="label">{isQuote ? "Prepared for" : "Bill to"}</p>
            <p className="mt-1 font-medium">{d.toName || "Client"}</p>
            <p className="whitespace-pre-line text-ink-muted">{d.toDetails}</p>
          </div>
          <div>
            <p className="label">Date</p>
            <p className="mt-1">{longDate(issue)}</p>
          </div>
          <div>
            <p className="label">{isQuote ? "Valid until" : "Due"}</p>
            <p className="mt-1">{dueLabel}</p>
          </div>
        </div>
        <div className="table-wrap mt-8">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-ink text-left">
                <th className="py-2 pr-3 font-medium">Description</th>
                <th className="py-2 pr-3 text-right font-medium">Qty</th>
                <th className="py-2 pr-3 text-right font-medium">Price</th>
                <th className="py-2 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, i) => (
                <tr key={i} className="border-b border-line align-top">
                  <td className="py-2 pr-3">{it.description || "–"}</td>
                  <td className="tabular py-2 pr-3 text-right">{Number.isFinite(it.quantity) ? it.quantity : "–"}</td>
                  <td className="tabular py-2 pr-3 text-right">{Number.isFinite(it.unitPrice) ? m(it.unitPrice) : "–"}</td>
                  <td className="tabular py-2 text-right">{m(lineTotal(it))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <dl className="tabular ml-auto mt-6 grid max-w-xs grid-cols-[1fr_auto] gap-x-6 gap-y-1.5">
          <dt className="text-ink-muted">Subtotal</dt>
          <dd className="text-right">{m(t.subtotal)}</dd>
          {t.discount > 0 && (
            <>
              <dt className="text-ink-muted">Discount ({pct(d.discountPercent)}%)</dt>
              <dd className="text-right">−{m(t.discount)}</dd>
            </>
          )}
          {t.contingency > 0 && (
            <>
              <dt className="text-ink-muted">Contingency ({pct(d.contingencyPercent)}%)</dt>
              <dd className="text-right">{m(t.contingency)}</dd>
            </>
          )}
          {t.tax > 0 && (
            <>
              <dt className="text-ink-muted">
                {d.taxLabel || "Tax"} ({pct(d.taxPercent)}%)
              </dt>
              <dd className="text-right">{m(t.tax)}</dd>
            </>
          )}
          <dt className="border-t border-ink pt-2 font-medium">{isQuote ? "Total" : "Total due"}</dt>
          <dd className="border-t border-ink pt-2 text-right text-lg font-medium">{m(t.total)}</dd>
        </dl>
        {d.notes && <p className="mt-10 whitespace-pre-line border-t border-line pt-4 text-ink-muted">{d.notes}</p>}
      </article>
    </div>
  );
}
