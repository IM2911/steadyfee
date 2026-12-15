/**
 * Guides. Every number in a worked example can be reproduced in the linked tool with the same values.
 * Legal and tax statements are general, sourced, and point readers to the rules where they work.
 */

export interface Source {
  title: string;
  url: string;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
  formula?: string;
}

export interface Guide {
  slug: string;
  title: string;
  navLabel: string;
  metaTitle: string;
  description: string;
  published: string;
  updated: string;
  summary: string;
  sections: GuideSection[];
  tools: string[];
  sources: Source[];
}

const SRC = {
  irsSelfEmployed: { title: "IRS — Self-employed individuals tax center", url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center" },
  irsEstimated: { title: "IRS — Estimated taxes", url: "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes" },
  govukSelfEmployed: { title: "GOV.UK — Working for yourself", url: "https://www.gov.uk/working-for-yourself" },
  govukInvoices: { title: "GOV.UK — Invoices: what they must include", url: "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" },
  euVatInvoices: { title: "Your Europe — VAT invoicing rules", url: "https://europa.eu/youreurope/business/taxation/vat/invoicing-rules/index_en.htm" },
  euLatePayment: { title: "EUR-Lex — Directive 2011/7/EU on combating late payment in commercial transactions", url: "https://eur-lex.europa.eu/eli/dir/2011/7/oj" },
  govukLatePayment: { title: "GOV.UK — Late commercial payments: interest and debt recovery", url: "https://www.gov.uk/late-commercial-payments-interest-debt-recovery" },
  nyFreelance: { title: "New York State Department of Labor — Freelance Isn't Free Act", url: "https://dol.ny.gov/freelance-isnt-free-act" },
} satisfies Record<string, Source>;

export const GUIDES: Guide[] = [
  {
    slug: "how-to-set-your-freelance-hourly-rate",
    title: "How to Set Your Freelance Hourly Rate",
    navLabel: "Setting your rate",
    metaTitle: "How to Set Your Freelance Hourly Rate (With the Formula)",
    description:
      "Work out a freelance hourly rate from the income you want, your business costs, tax and the hours you can really bill, with a worked example and the mistakes that leave freelancers underpaid.",
    published: "2026-12-15",
    updated: "2026-12-15",
    summary: "Start from what you need to earn, add costs and tax, and divide by the hours you can actually bill, which is far fewer than the hours you work.",
    sections: [
      {
        heading: "Why the salary shortcut fails",
        paragraphs: [
          "The most common way to pick a first freelance rate is to take an old salary and divide it by 2,080, the hours in a 40-hour week over 52 weeks. It feels reasonable and it is almost always too low, for three reasons.",
          "First, an employer paid for things you now pay yourself: the laptop, the software, the desk, the insurance, the pension contribution and, in many countries, a share of social security. Second, nobody pays you for holidays, public holidays or the week you were ill. Third, and most important, a large part of a freelancer's week is work no client will pay for: finding clients, writing proposals, invoicing, bookkeeping, learning and the gaps between projects.",
        ],
      },
      {
        heading: "The formula",
        paragraphs: [
          "A rate that covers your life works backwards from the money you want to keep. Gross it up for tax, add the cost of running the business, and divide by the hours that can be billed.",
        ],
        formula:
          "Revenue needed = income you want ÷ (1 − tax share) + business costs\nBillable hours = (52 − weeks off) × hours a week × billable share\nHourly rate = revenue needed ÷ billable hours",
      },
      {
        heading: "Step 1: The income you want to keep",
        paragraphs: [
          "Use the amount you want to have after tax and after business costs: what pays rent, food, savings and a pension. Be honest about savings. An employee's pension contribution and emergency fund are now your job, and they belong in this number.",
        ],
      },
      {
        heading: "Step 2: Business costs",
        paragraphs: ["List what the business spends in a year. Typical lines for a freelancer working from a laptop:"],
        list: [
          "Hardware, spread over its life: a 1,800 laptop kept three years is 600 a year.",
          "Software subscriptions: design tools, office suite, accounting, cloud storage, a domain and email.",
          "Insurance: professional liability, equipment, health where it is not public.",
          "An accountant or tax adviser, bank and payment fees.",
          "Coworking or a share of home costs, travel to clients, training and books.",
        ],
      },
      {
        heading: "Step 3: Tax as a share of profit",
        paragraphs: [
          "Income tax and social contributions are charged on profit, revenue minus allowable costs, at rates that depend on your country, your income and your circumstances. For pricing you only need a planning figure: the share of profit you set aside. Many freelancers use something between 25 and 35 percent, but check it against your own tax rules or an adviser; the tax centres of the IRS in the US and GOV.UK in the UK are good starting points.",
          "Grossing up matters. If you want to keep 50,000 and set aside 30 percent, you need 50,000 ÷ 0.7 = 71,429 of profit, not 65,000.",
        ],
      },
      {
        heading: "Step 4: Hours you can bill",
        paragraphs: [
          "Start with the weeks you will work. Five weeks of holiday plus public holidays plus a few sick days is already seven weeks off for many people, leaving 45. Then take the hours you work in a week and the share of them a client will pay for. For established freelancers with steady clients, 60 to 70 percent billable is common; when you are still finding clients it can be under 50.",
        ],
        table: {
          head: ["Billable share", "Billable hours a year (45 weeks × 40 hours)"],
          rows: [
            ["80%", "1,440"],
            ["60%", "1,080"],
            ["50%", "900"],
          ],
        },
      },
      {
        heading: "Worked example",
        list: [
          "Income to keep 60,000; business costs 6,000; tax set-aside 28 percent.",
          "Profit needed: 60,000 ÷ 0.72 = 83,333. Revenue needed: 83,333 + 6,000 = 89,333.",
          "Weeks off 7, so 45 working weeks; 40 hours a week at 60 percent billable: 45 × 40 × 0.6 = 1,080 hours.",
          "Hourly rate: 89,333 ÷ 1,080 = 82.72. Day rate for 8 hours: 661.73.",
          "The salary shortcut would have given 60,000 ÷ 2,080 = 28.85 an hour, about a third of what this freelancer needs.",
        ],
      },
      {
        heading: "The floor, not the price",
        paragraphs: [
          "The result is the least you can charge and still reach your goal. Your price can and often should be higher: what clients in your field pay, the value of the work to them, and how scarce your skills are all push it up. Treat the calculated rate as the line you do not go under, and revisit it every year or whenever your costs or hours change.",
        ],
      },
    ],
    tools: ["freelance-rate-calculator", "rate-converter"],
    sources: [SRC.irsSelfEmployed, SRC.irsEstimated, SRC.govukSelfEmployed],
  },
  {
    slug: "hourly-vs-day-rate-vs-project-pricing",
    title: "Hourly, Day Rate or Fixed Price: How to Choose",
    navLabel: "Pricing models",
    metaTitle: "Hourly vs Day Rate vs Fixed Project Price for Freelancers",
    description: "When to charge by the hour, by the day or a fixed project price, how each one moves the risk between you and the client, and how to convert between them.",
    published: "2026-12-15",
    updated: "2026-12-15",
    summary: "Hourly suits open-ended work, day rates suit on-site or embedded work, and fixed prices suit well-defined projects. Each moves risk to a different side of the table.",
    sections: [
      {
        heading: "Three models, one question: who carries the risk?",
        paragraphs: [
          "Every pricing model answers the same question differently: if the work takes longer than expected, who pays for it? Charging by the hour puts that risk on the client. A fixed project price puts it on you. Day rates sit between: the client pays for your time, but in larger, simpler blocks.",
        ],
      },
      {
        heading: "Hourly",
        paragraphs: [
          "Hourly billing is simple to explain and fair when the scope is unclear: support work, maintenance, consulting calls, edits that arrive one at a time. It needs a time record the client can trust, and it caps your income at the hours you work. It also rewards slowness: the faster you get, the less you earn for the same job.",
        ],
      },
      {
        heading: "Day rate",
        paragraphs: [
          "A day rate is common for work at the client's office, workshops, shoots and contract roles inside a team. It cuts out arguments about a few minutes here and there. Agree what a day is, usually 7.5 or 8 hours, and what happens to a half day or a long evening, before the work starts.",
        ],
        formula: "Day rate = hourly rate × hours in a day",
      },
      {
        heading: "Fixed project price",
        paragraphs: [
          "A fixed price is what most clients prefer: they know the cost up front. It works when the deliverables are clear and you have done similar work before. Build it from an estimate of hours at your hourly rate, add a contingency for unknowns, and write down exactly what is included and how many rounds of changes the price covers. Done well, a fixed price lets you earn more than your hourly rate as you get faster.",
        ],
        formula: "Fixed price = estimated hours × hourly rate × (1 + contingency) + costs you pass on",
      },
      {
        heading: "Converting between them",
        paragraphs: [
          "Keep one source of truth, your hourly rate, and convert from it. A month is not four weeks: with 46 working weeks and 40 hours, a month averages 46 × 40 ÷ 12 = 153 hours, not 160 or 173.",
        ],
        table: {
          head: ["From an hourly rate of 80", "Hours", "Rate"],
          rows: [
            ["Day (8 hours)", "8", "640"],
            ["Week (5 days)", "40", "3,200"],
            ["Month (46 weeks ÷ 12)", "153.3", "12,267"],
            ["Year (46 weeks)", "1,840", "147,200"],
          ],
        },
      },
      {
        heading: "Which one to use",
        list: [
          "Unclear scope or ongoing small requests: hourly, with a monthly cap or a retainer.",
          "Embedded in a team or on site: a day rate.",
          "A defined deliverable you have made before: a fixed price with a written scope.",
          "A new kind of project: a paid discovery phase at an hourly or day rate, then a fixed price for the rest.",
        ],
      },
    ],
    tools: ["rate-converter", "quote-calculator", "freelance-rate-calculator"],
    sources: [SRC.govukSelfEmployed],
  },
  {
    slug: "how-to-write-a-project-quote",
    title: "How to Write a Freelance Project Quote",
    navLabel: "Writing a quote",
    metaTitle: "How to Write a Freelance Project Quote That Clients Approve",
    description: "Estimate the hours, add contingency, set out what is included and the payment terms, and send a quote that is clear enough to approve without a call.",
    published: "2026-12-15",
    updated: "2026-12-15",
    summary: "Break the work into tasks, estimate each in hours, add 10 to 20 percent contingency, and write down the scope, the changes included and how you will be paid.",
    sections: [
      {
        heading: "What a quote has to do",
        paragraphs: [
          "A quote is a fixed offer: this work, for this price, under these terms, until this date. Its job is to let the client say yes without another meeting, and to protect you when the project grows. A number alone does neither. The scope, the assumptions and the terms are what make a quote safe to send.",
        ],
      },
      {
        heading: "Step 1: Break the work into tasks",
        paragraphs: [
          "List the work in the order it will happen, each task small enough to estimate in hours: a call, research, a first draft, revisions, setup, testing, handover. Tasks you forget are hours you work for free, so include project management, email and file preparation.",
        ],
      },
      {
        heading: "Step 2: Estimate, then add contingency",
        paragraphs: [
          "Estimate each task in hours and multiply by your hourly rate. Then add a contingency for the unknowns every project has: unclear feedback, a late asset, a technical surprise. Ten percent suits work you have done many times; 20 percent or more suits anything new. Show the contingency as its own line or build it into the tasks, but do not drop it to win the job.",
        ],
        formula: "Quote = Σ (hours × rate) + fixed costs, + contingency, − discount, + tax",
      },
      {
        heading: "Worked example: a small website",
        table: {
          head: ["Line", "Hours", "Rate", "Amount"],
          rows: [
            ["Discovery workshop and brief", "6", "80", "480"],
            ["Design: three page templates", "24", "80", "1,920"],
            ["Build and launch", "30", "80", "2,400"],
            ["Stock photography licence", "1", "180", "180"],
            ["Subtotal", "", "", "4,980"],
            ["Contingency 10%", "", "", "498"],
            ["Total", "", "", "5,478"],
          ],
        },
      },
      {
        heading: "Step 3: Write the scope",
        list: [
          "What is included: the deliverables, in plain words and numbers (three page templates, not \"the design\").",
          "What is not included: copywriting, photography, hosting, anything the client might assume.",
          "Rounds of changes: two is common; after that, changes are charged at your hourly rate.",
          "What you need from the client and by when: content, logins, feedback within five working days.",
        ],
      },
      {
        heading: "Step 4: Terms and validity",
        paragraphs: [
          "State how you will be paid (for example 50 percent to book the work and 50 percent on delivery), when invoices are due, and how long the quote stays valid; 30 days is common. A deposit is the simplest protection against a project that stops halfway.",
        ],
      },
      {
        heading: "Sending it",
        paragraphs: [
          "Send the quote as a PDF with a short email that repeats the total and the start date. Follow up after three or four working days. When the client accepts, keep their written acceptance: an email reply is enough in many places, and it is your record of the agreed scope.",
        ],
      },
    ],
    tools: ["quote-calculator", "freelance-rate-calculator"],
    sources: [SRC.nyFreelance, SRC.govukSelfEmployed],
  },
  {
    slug: "what-to-put-on-a-freelance-invoice",
    title: "What to Put on a Freelance Invoice",
    navLabel: "Invoice checklist",
    metaTitle: "What to Include on a Freelance Invoice: A Checklist",
    description: "The details every freelance invoice needs, the extra ones VAT and GST rules add, and the habits that get invoices paid on time.",
    published: "2026-12-15",
    updated: "2026-12-15",
    summary: "A unique number, both parties' details, dates, a clear list of what you charge for, totals, tax where it applies and how to pay. Some countries require more.",
    sections: [
      {
        heading: "The basics every invoice needs",
        list: [
          "The word \"Invoice\" and a unique, sequential number (INV-001, INV-002…).",
          "Your name or business name, address and contact email.",
          "The client's name and address.",
          "The date of the invoice and, if different, the date the work was delivered.",
          "A line for each thing you charge: what it is, the quantity or hours, the price and the amount.",
          "The subtotal, any discount, tax and the total due.",
          "The due date and how to pay: bank details or a payment link.",
        ],
      },
      {
        heading: "When tax rules add more",
        paragraphs: [
          "If you are registered for VAT, GST or sales tax, the law usually adds details: your tax registration number, the client's number for business sales in some cases, the tax rate and amount on each line or in total, and wording for special cases such as the reverse charge on cross-border services in the EU. The UK government and the EU's Your Europe portal list exactly what an invoice must include there; other countries publish similar rules. If you are not registered, do not add tax to your invoices.",
        ],
      },
      {
        heading: "Numbering",
        paragraphs: [
          "Numbers must be unique and should run in order without gaps, because tax authorities read gaps as missing invoices. A prefix with the year (2026-014) or a simple counter both work. Never reuse a number, even after cancelling an invoice: issue a credit note instead.",
        ],
      },
      {
        heading: "Descriptions that avoid questions",
        paragraphs: [
          "Write each line so the person paying, who may not be the person you worked with, understands it without asking: \"Logo design: three concepts and final files\" rather than \"Design work\". Refer to the quote or purchase order number when there is one; large companies often cannot pay an invoice without it.",
        ],
      },
      {
        heading: "Habits that get invoices paid",
        list: [
          "Invoice the day the work is delivered, not at the end of the month.",
          "Agree the payment terms before you start and print the due date on the invoice, not only \"net 14\".",
          "Send it to the right person: ask who handles invoices and whether they need a PO number.",
          "Make paying easy: full bank details, a reference to quote, and a payment link if you use one.",
          "Keep a copy of every invoice you send, in order, for your accounts.",
        ],
      },
    ],
    tools: ["invoice-generator", "quote-calculator"],
    sources: [SRC.govukInvoices, SRC.euVatInvoices, SRC.irsSelfEmployed],
  },
  {
    slug: "margin-vs-markup",
    title: "Margin vs Markup: The Difference and How to Convert",
    navLabel: "Margin vs markup",
    metaTitle: "Margin vs Markup Explained, With Formulas and a Conversion Table",
    description: "Margin is profit as a share of the price; markup is profit as a share of the cost. Learn both formulas, why they differ, and how to convert one into the other.",
    published: "2026-12-15",
    updated: "2026-12-15",
    summary: "A 50 percent markup is only a 33 percent margin. Mixing the two is one of the easiest ways to price work below what you meant.",
    sections: [
      {
        heading: "Two ways to describe the same profit",
        paragraphs: [
          "Buy something for 60 and sell it for 100 and you make 40. That profit is 40 percent of the price, the margin, and 67 percent of the cost, the markup. Both numbers are right; they just divide by different things. Freelancers meet this whenever they resell something: printing, licences, stock images, hardware, subcontracted work.",
        ],
        formula: "Margin = (price − cost) ÷ price\nMarkup = (price − cost) ÷ cost",
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "If you want a 30 percent margin and add 30 percent to the cost, you get a 23 percent margin. On a subcontract that costs you 10,000, a 30 percent margin means a price of 14,286, while a 30 percent markup gives 13,000: almost 1,300 less. Decide which one you mean and use its formula to set the price.",
        ],
        formula: "Price from a margin = cost ÷ (1 − margin)\nPrice from a markup = cost × (1 + markup)",
      },
      {
        heading: "Conversion table",
        table: {
          head: ["Markup", "Margin"],
          rows: [
            ["10%", "9.1%"],
            ["20%", "16.7%"],
            ["25%", "20%"],
            ["33.3%", "25%"],
            ["50%", "33.3%"],
            ["100%", "50%"],
          ],
        },
        formula: "Margin = markup ÷ (1 + markup)    Markup = margin ÷ (1 − margin)",
      },
      {
        heading: "Worked example",
        list: [
          "A print run costs you 600 and you want a 40 percent margin.",
          "Price: 600 ÷ (1 − 0.40) = 1,000. Profit 400.",
          "Check: 400 ÷ 1,000 = 40 percent margin; 400 ÷ 600 = 66.7 percent markup.",
          "Adding 40 percent to the cost instead would give 840, a margin of only 28.6 percent.",
        ],
      },
      {
        heading: "Margins on your own time",
        paragraphs: [
          "For your own hours there is no cost of goods in the usual sense, but the same thinking applies when you hire help. If a subcontractor costs you 50 an hour and you bill the client 80, your margin on those hours is 37.5 percent, and that margin has to pay for your time managing them.",
        ],
      },
    ],
    tools: ["margin-calculator", "quote-calculator"],
    sources: [],
  },
  {
    slug: "how-to-price-a-retainer",
    title: "How to Price a Freelance Retainer",
    navLabel: "Pricing retainers",
    metaTitle: "How to Price a Freelance Retainer (and Avoid Unpaid Hours)",
    description: "Set a monthly retainer from hours and your rate, decide whether to discount for the commitment, handle unused and extra hours, and check the real hourly rate you earn.",
    published: "2026-12-15",
    updated: "2026-12-15",
    summary: "A retainer is a block of your time paid in advance every month. Price it from hours and your rate, agree what happens to unused and extra hours, and check the rate you really earn.",
    sections: [
      {
        heading: "What a retainer is",
        paragraphs: [
          "A retainer is a monthly fee for a set amount of your time or a set list of work, paid at the start of the month. For the client it means guaranteed access to you; for you it means predictable income and less selling. It suits ongoing work: maintenance, content, social media, design support, bookkeeping.",
        ],
      },
      {
        heading: "The basic price",
        formula: "Monthly fee = hourly rate × hours a month × (1 − discount)",
        paragraphs: [
          "Start from hours the client really needs, based on past months if you have them. A small discount, 5 to 15 percent, is a common thank-you for a longer commitment, but it is optional: the stability already has value to the client.",
        ],
      },
      {
        heading: "Worked example",
        list: [
          "Hourly rate 85, 20 hours a month, 10 percent discount, six months.",
          "Monthly fee: 85 × 20 × 0.9 = 1,530; effective hourly rate 76.50.",
          "Value of the deal: 1,530 × 6 = 9,180.",
          "If the client used 16 hours last month, the real rate was 1,530 ÷ 16 = 95.63 an hour.",
          "If they used 26 hours, it fell to 58.85 an hour, which is why extra hours need a rule.",
        ],
      },
      {
        heading: "Unused and extra hours",
        paragraphs: ["Agree both in writing before the first month. Common choices:"],
        list: [
          "Unused hours expire at the end of the month, or roll over for one month only.",
          "Extra hours are billed at your normal hourly rate, without the retainer discount.",
          "Urgent work outside the agreed response time costs more or waits for the next month.",
        ],
      },
      {
        heading: "Review it every quarter",
        paragraphs: [
          "Compare the hours used with the hours paid for every month. If the client keeps going over, raise the retainer; if they keep using far less, lower it before they start to wonder what they pay for. A retainer that matches reality is the one that gets renewed.",
        ],
      },
    ],
    tools: ["retainer-calculator", "freelance-rate-calculator"],
    sources: [],
  },
  {
    slug: "payment-terms-for-freelancers",
    title: "Payment Terms for Freelancers: Deposits, Due Dates and Late Payment",
    navLabel: "Payment terms",
    metaTitle: "Freelance Payment Terms: Deposits, Net 14 or 30, and Late Fees",
    description:
      "Choose payment terms that protect your cash flow: deposits, due dates, milestone payments, and what the late-payment rules in the EU, UK and New York allow.",
    published: "2026-12-15",
    updated: "2026-12-15",
    summary: "Agree terms before the work starts, take a deposit on larger projects, put a real due date on every invoice, and know the late-payment rules where you and your client work.",
    sections: [
      {
        heading: "Agree terms before you start",
        paragraphs: [
          "Payment terms are easiest to set when nobody owes anybody anything. Put them in the quote or contract: how much is paid when, how invoices are sent, how long the client has to pay and what happens if they are late. Raising them only when an invoice is overdue makes them feel like a threat.",
        ],
      },
      {
        heading: "Common terms",
        table: {
          head: ["Term", "Means", "Suits"],
          rows: [
            ["Due on receipt", "Pay when the invoice arrives", "Small jobs, new clients"],
            ["Net 14", "Pay within 14 days of the invoice date", "Most freelance work"],
            ["Net 30", "Pay within 30 days", "Larger companies with monthly payment runs"],
            ["50/50", "Half to book, half on delivery", "Fixed-price projects"],
            ["Milestones", "A payment after each stage", "Projects over a few weeks"],
          ],
        },
      },
      {
        heading: "Deposits",
        paragraphs: [
          "A deposit, often 25 to 50 percent, confirms the client is serious, pays for your time if the project stops, and keeps your cash flow steady on long jobs. Make the start date depend on the deposit arriving.",
        ],
      },
      {
        heading: "Late payment: what the law says",
        paragraphs: [
          "The rules depend on where the business relationship sits. They are summarised here for orientation only; check the current rules and, for anything disputed, get advice.",
        ],
        list: [
          "European Union: the Late Payment Directive (2011/7/EU) sets, for business-to-business transactions, statutory interest of at least 8 percentage points above the European Central Bank's reference rate and a fixed minimum of 40 euros in recovery costs. It limits agreed payment periods between businesses to 60 days unless expressly agreed and not grossly unfair. Each member state applies it through its own law.",
          "United Kingdom: for late business-to-business payments you can claim statutory interest of 8 percent plus the Bank of England base rate, plus a fixed sum of 40, 70 or 100 pounds depending on the size of the debt, unless your contract sets a different interest rate.",
          "New York: the Freelance Isn't Free Act requires a written contract for freelance work of 800 dollars or more (including work for the same client over 120 days) and, when the contract sets no date, payment within 30 days of finishing the work.",
        ],
      },
      {
        heading: "Chasing politely and firmly",
        list: [
          "The day after the due date: a short, friendly reminder with the invoice attached.",
          "A week later: a second reminder that names the amount, the original due date and the payment details again.",
          "Two to three weeks late: a call, then a formal letter that mentions interest or the late-payment rules that apply.",
          "Stop new work for clients who are seriously late until the balance is paid.",
        ],
      },
    ],
    tools: ["invoice-generator", "quote-calculator"],
    sources: [SRC.euLatePayment, SRC.govukLatePayment, SRC.nyFreelance],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
