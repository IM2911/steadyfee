export const TOOLS = [
  {
    slug: "freelance-rate-calculator",
    name: "Freelance rate calculator",
    short: "Hourly and day rate",
    line: "The hourly and day rate that covers your income, tax, costs and time off.",
  },
  {
    slug: "invoice-generator",
    name: "Invoice generator",
    short: "Invoices",
    line: "A clean invoice you can print or save as PDF, saved in your browser.",
  },
  {
    slug: "quote-calculator",
    name: "Project quote calculator",
    short: "Project quotes",
    line: "Hours and fixed items, contingency and tax, as a quote you can send.",
  },
  {
    slug: "margin-calculator",
    name: "Margin and markup calculator",
    short: "Margin and markup",
    line: "Profit, margin and markup from any two of cost, price and percentage.",
  },
  {
    slug: "retainer-calculator",
    name: "Retainer calculator",
    short: "Retainers",
    line: "A monthly retainer fee, its real hourly rate and the value of the deal.",
  },
  {
    slug: "rate-converter",
    name: "Rate converter",
    short: "Rate converter",
    line: "Turn an hourly, day, weekly, monthly or yearly rate into all the others.",
  },
] as const;

export type ToolSlug = (typeof TOOLS)[number]["slug"];

export const NAV = [
  { href: "/tools", label: "Tools" },
  { href: "/invoice-generator", label: "Invoices" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
] as const;
