/**
 * Site-wide configuration. Values that differ per deployment come from
 * NEXT_PUBLIC_* variables (see .env.example). Nothing secret belongs here:
 * every NEXT_PUBLIC_ value ends up in the browser bundle.
 */

function cleanUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export const SITE = {
  name: "Steadyfee",
  tagline: "Pricing and invoice tools for freelancers",
  description:
    "Free tools for freelancers: work out an hourly and day rate that covers tax, costs and time off, build a project quote, make a printable invoice and check margins. No account; everything stays in your browser.",
  /** Canonical origin. Set NEXT_PUBLIC_SITE_URL when a custom domain is connected. */
  url: cleanUrl(process.env.NEXT_PUBLIC_SITE_URL || "https://steadyfee.pages.dev"),
  /** Operator (an individual). The email is intentionally not published. */
  operator: {
    name: "Izam Montilla Gómez",
    location: "Barcelona, Spain",
  },
  /** Formspree endpoint for the contact form. Override with NEXT_PUBLIC_CONTACT_FORM_ENDPOINT. */
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "https://formspree.io/f/xnpdnwjl",
  contactRetention: "one month",
  lastReviewed: "2026-12-15",
  locale: "en",
} as const;

export function absoluteUrl(path = "/"): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "US dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "Pound sterling" },
  { code: "CAD", symbol: "CA$", label: "Canadian dollar" },
  { code: "AUD", symbol: "A$", label: "Australian dollar" },
  { code: "INR", symbol: "₹", label: "Indian rupee" },
  { code: "MXN", symbol: "MX$", label: "Mexican peso" },
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number]["code"];

export function formatMoney(value: number, currency: CurrencyCode, digits = 2): string {
  if (!Number.isFinite(value)) return "–";
  return new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

export function formatNumber(value: number, digits = 0): string {
  if (!Number.isFinite(value)) return "–";
  return new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}
