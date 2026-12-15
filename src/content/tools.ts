import type { ToolSlug } from "@/lib/nav";

export interface ToolContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  howTo: string[];
  formula?: string;
  example?: { title: string; steps: string[] };
  notes: string[];
  faqs: { q: string; a: string }[];
  guides: string[];
}

export const TOOL_CONTENT: Record<ToolSlug, ToolContent> = {
  "freelance-rate-calculator": {
    metaTitle: "Freelance Rate Calculator: Hourly and Day Rate",
    metaDescription: "Work out the minimum freelance hourly and day rate that covers the income you want, business costs, tax and time off, from the hours you can really bill.",
    h1: "Freelance hourly rate calculator",
    lead: "Enter the income you want to keep, your costs, tax and time off. The calculator works back to the minimum hourly and day rate, using only the hours a client will pay for.",
    howTo: [
      "Enter the income you want to keep in a year, after tax and business costs.",
      "Add your yearly business costs: software, hardware spread over its life, insurance, an accountant.",
      "Set the share of profit you put aside for income tax and social contributions.",
      "Enter the weeks you won't work, your hours a week and the share of them you can bill.",
    ],
    formula: "Revenue needed = income ÷ (1 − tax share) + costs\nBillable hours = (52 − weeks off) × hours a week × billable share\nHourly rate = revenue needed ÷ billable hours",
    example: {
      title: "The example already filled in",
      steps: [
        "Income 60,000, costs 6,000, tax set-aside 28%: revenue needed 60,000 ÷ 0.72 + 6,000 = 89,333.",
        "52 − 7 weeks off = 45 weeks × 40 hours × 60% billable = 1,080 billable hours.",
        "89,333 ÷ 1,080 = 82.72 an hour, or 661.73 for an 8-hour day.",
      ],
    },
    notes: [
      "The tax share is a planning figure, not your tax bill. Real tax depends on your country, allowances and income; check it with your tax office or an adviser.",
      "The result is a floor. Price higher when the market, your experience or the value of the work allow it.",
    ],
    faqs: [
      { q: "What billable share should I use?", a: "Many established freelancers bill 60 to 70 percent of their working hours. While you are still finding clients, 50 percent or less is more realistic. Track a few weeks of your time to find your own figure." },
      { q: "Why not just divide a salary by 2,080 hours?", a: "Because a salary comes with paid holidays, an employer's costs and no unpaid admin time. Dividing by 2,080 usually gives a rate a third to a half of what a freelancer needs." },
      { q: "Does it include VAT or sales tax?", a: "No. The rate is your price before any VAT, GST or sales tax you have to add to invoices." },
      { q: "Is my data sent anywhere?", a: "No. The calculation runs in your browser and the values are saved only in this browser, so they are there next time." },
    ],
    guides: ["how-to-set-your-freelance-hourly-rate", "hourly-vs-day-rate-vs-project-pricing"],
  },
  "invoice-generator": {
    metaTitle: "Free Invoice Generator for Freelancers (Print or PDF)",
    metaDescription: "Make a clean freelance invoice in your browser: line items, discount, VAT or sales tax, due date and payment details. Print it or save it as PDF. No sign-up.",
    h1: "Free invoice generator for freelancers",
    lead: "Fill in your details, the client and the work, and the invoice builds itself beside the form. Print it or save it as a PDF. It is saved in this browser only, and nothing is uploaded.",
    howTo: [
      "Set the invoice number, date, payment term in days and currency.",
      "Add your details and the client's: name, address, email and tax ID where you have one.",
      "Add a line for each thing you charge, with the hours or quantity and the price.",
      "Add tax if you are registered for it, then press Print or save as PDF and choose Save as PDF.",
    ],
    formula: "Line amount = quantity × price\nTotal = subtotal − discount + tax",
    notes: [
      "Some countries require more on an invoice, such as your VAT number or specific wording. Check the rules where you are registered.",
      "Start the next invoice moves the number on by one and keeps your own details.",
    ],
    faqs: [
      { q: "How do I save the invoice as a PDF?", a: "Press Print or save as PDF and choose Save as PDF (or Microsoft Print to PDF) as the printer. Only the invoice prints; the form and the site's menus are hidden." },
      { q: "Where is my invoice stored?", a: "In this browser's local storage, on this device only. Clearing your browser data deletes it, so keep the PDFs you send." },
      { q: "Should I add VAT or sales tax?", a: "Only if you are registered for it. Set the tax rate to 0 otherwise. The tax name field lets you write VAT, GST or Sales tax." },
      { q: "Can I use any currency?", a: "Choose from US dollar, euro, pound, Canadian and Australian dollar, rupee and Mexican peso. Amounts are formatted for that currency." },
    ],
    guides: ["what-to-put-on-a-freelance-invoice", "payment-terms-for-freelancers"],
  },
  "quote-calculator": {
    metaTitle: "Project Quote Calculator for Freelancers",
    metaDescription: "Build a freelance project quote from hours and fixed costs, add contingency, discount and tax, and print it as a PDF with your terms.",
    h1: "Project quote calculator",
    lead: "List the tasks with their hours and rate, add fixed costs and a contingency for unknowns, and the quote is ready to print or save as a PDF, terms included.",
    howTo: [
      "Break the project into tasks and enter each with its hours and your hourly rate.",
      "Add fixed costs you pass on, such as licences or printing, as quantity 1.",
      "Set a contingency: about 10% for familiar work, 20% or more for anything new.",
      "Write the terms: deposit, rounds of changes and how long the quote is valid.",
    ],
    formula: "Subtotal = Σ quantity × price\nContingency = (subtotal − discount) × contingency %\nTotal = subtotal − discount + contingency + tax",
    example: {
      title: "The example already filled in",
      steps: ["6 + 24 + 30 hours at 80 plus a 180 licence: subtotal 4,980.", "Contingency 10%: 498.", "Total 5,478."],
    },
    notes: ["Keep the client's written acceptance of the quote: it is your record of the agreed scope."],
    faqs: [
      { q: "Should the contingency be shown to the client?", a: "Either works. A separate line explains why the price is higher than the sum of the tasks; building it into the tasks keeps the quote short. What matters is that it is there." },
      { q: "How long should a quote be valid?", a: "Thirty days is common. After that your availability and costs may have changed, so you can quote again." },
      { q: "Can I turn the quote into an invoice?", a: "Open the invoice generator and enter the same lines. Many freelancers invoice a deposit first and the balance on delivery." },
    ],
    guides: ["how-to-write-a-project-quote", "hourly-vs-day-rate-vs-project-pricing"],
  },
  "margin-calculator": {
    metaTitle: "Margin and Markup Calculator",
    metaDescription: "Calculate profit, margin and markup from cost and price, or find the price for a target margin or markup. Shows both percentages side by side.",
    h1: "Margin and markup calculator",
    lead: "Enter any two of cost, price and percentage to get the profit, the margin and the markup side by side, so you never price with the wrong one.",
    howTo: ["Choose what you know: cost and price, cost and a target margin, cost and a markup, or price and margin.", "Enter the two values.", "Read the price, profit, margin and markup on the right."],
    formula: "Margin = (price − cost) ÷ price\nMarkup = (price − cost) ÷ cost\nPrice from a margin = cost ÷ (1 − margin)",
    example: { title: "The example already filled in", steps: ["Cost 600, price 1,000: profit 400.", "Margin 400 ÷ 1,000 = 40%. Markup 400 ÷ 600 = 66.7%."] },
    notes: ["A margin can never reach 100 percent; a markup has no upper limit."],
    faqs: [
      { q: "What is the difference between margin and markup?", a: "Both describe the same profit. Margin divides it by the price, markup by the cost. A 50% markup is a 33.3% margin." },
      { q: "Which one should I use for pricing?", a: "Use the one your target is written in. Businesses usually plan in margins; adding a markup to a cost is quicker on the spot. The calculator shows both so you can check." },
    ],
    guides: ["margin-vs-markup"],
  },
  "retainer-calculator": {
    metaTitle: "Retainer Calculator for Freelancers",
    metaDescription: "Price a monthly freelance retainer from your hourly rate and hours, with an optional discount, and see the effective and real hourly rate and the value of the deal.",
    h1: "Freelance retainer calculator",
    lead: "Set your hourly rate, the hours a month and any discount for the commitment. See the monthly fee, the value of the deal and, from last month's hours, the rate you really earned.",
    howTo: [
      "Enter your hourly rate and the hours the client needs each month.",
      "Add a discount for the commitment if you offer one; 5 to 15% is common.",
      "Set the length of the agreement in months.",
      "Optionally enter the hours actually used last month to see your real hourly rate.",
    ],
    formula: "Monthly fee = rate × hours × (1 − discount)\nReal hourly rate = monthly fee ÷ hours used",
    example: {
      title: "The example already filled in",
      steps: ["85 an hour × 20 hours × 0.9 = 1,530 a month, an effective 76.50 an hour.", "Six months: 9,180."],
    },
    notes: ["Agree in writing what happens to unused hours and how extra hours are billed."],
    faqs: [
      { q: "Should I discount a retainer?", a: "It is optional. A small discount rewards a long commitment, but the predictable work already has value for the client." },
      { q: "What if the client uses more hours?", a: "Bill extra hours at your normal rate, and raise the retainer if it happens every month." },
    ],
    guides: ["how-to-price-a-retainer", "how-to-set-your-freelance-hourly-rate"],
  },
  "rate-converter": {
    metaTitle: "Hourly to Day, Monthly and Yearly Rate Converter",
    metaDescription: "Convert a freelance rate between hourly, daily, weekly, monthly and yearly, using your own hours a day, days a week and billable weeks a year.",
    h1: "Freelance rate converter",
    lead: "Turn an hourly, daily, weekly, monthly or yearly rate into all the others, using your own working day and the weeks you really bill.",
    howTo: ["Enter the rate you know and choose its period.", "Set your hours in a day and days in a week.", "Set the weeks you bill in a year: 52 minus holidays and other time off."],
    formula: "Hourly = rate ÷ hours in its period\nMonth = year ÷ 12",
    example: { title: "The example already filled in", steps: ["500 a day ÷ 8 hours = 62.50 an hour.", "× 40 hours × 46 weeks = 115,000 a year, 9,583.33 a month."] },
    notes: ["A month is a twelfth of the billable year, so it already allows for your weeks off."],
    faqs: [
      { q: "How many hours are in a working month?", a: "With 46 billable weeks of 40 hours, 46 × 40 ÷ 12 = 153.3 hours, fewer than the 160 or 173 often quoted." },
      { q: "How do I compare a salary with a freelance rate?", a: "Enter the salary as a yearly rate to see the equivalent hourly figure, then remember a freelancer also pays their own costs, tax and unpaid time. The rate calculator accounts for those." },
    ],
    guides: ["hourly-vs-day-rate-vs-project-pricing", "how-to-set-your-freelance-hourly-rate"],
  },
};
