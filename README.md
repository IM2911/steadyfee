# Steadyfee — pricing and invoice tools for freelancers

Free tools and guides for freelancers who price their own work: an hourly and day rate calculator, an invoice generator, a project quote builder, a margin and markup calculator, a retainer calculator and a rate converter, plus seven guides. Everything runs in the visitor's browser; no account, no database, no server code.

Live: **https://steadyfee.pages.dev**

## Stack

| Part | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router), **static export** (`output: "export"`) | Every page is pre-rendered HTML: fast, free to host, nothing to run or patch on a server |
| UI | React 19, TypeScript (strict), Tailwind CSS 4, Lucide icons | |
| Home page | `public/index.html`, built with the taste-skill kit (`public/assets`) | Its layout, motion and checks; inner pages copy its tokens in `src/app/globals.css` |
| Fonts | Schibsted Grotesk + JetBrains Mono, self-hosted | No request to Google Fonts |
| Tests | Vitest (`tests/`) | All pricing maths lives in `src/lib/calc.ts` and is tested |
| Hosting | Cloudflare Pages (free plan), static assets only | No Worker runs per request, so no CPU limits and no 500 errors |

## Commands

```bash
npm install
npm run dev        # http://localhost:3000 (inner pages; the home page is public/index.html)
npm run check      # typecheck, lint, tests, production build
npm run build      # static export to out/
npm run preview    # serve out/ on http://localhost:4173, like the real host
npm run deploy     # build and upload out/ to the Cloudflare Pages project "steadyfee"
```

`npm run deploy` needs `npx wrangler login` once, with the Cloudflare account that owns the project.

## Structure

```
public/index.html          Home page (static, taste-skill kit). Do not edit the adsense:start block by hand.
public/assets/             The kit's CSS/JS and the self-hosted fonts. Do not edit the kit's files.
public/_headers            Security headers and caching for Cloudflare Pages.
src/app/(site)/            Every other page: tools, guides, about, contact, legal and cookie pages.
src/components/tools/      The six tools (client components) and their shared fields.
src/components/ads/        AdSlot / AdUnit: render only with a real publisher and slot ID.
src/content/guides.ts      The seven guides (text, tables, formulas, sources).
src/content/tools.ts       The explanations, formulas, examples and FAQs under each tool.
src/lib/calc.ts            Pure pricing maths (tested in tests/calc.test.ts).
src/lib/site.ts            Name, URL, operator, currencies, formatting.
scripts/sync-adsense.mjs   Writes the AdSense ID into public/index.html and public/ads.txt (runs before every build).
.taste-skill/              The design deal, gate results and waivers.
```

## Environment variables

Copy `.env.example` to `.env.local` (never commit it). All values are public.

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://steadyfee.pages.dev` | Canonical origin, sitemap, Open Graph |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | empty | `ca-pub-…`. Empty means no ad code, no ads.txt line |
| `NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOL` | empty | Ad unit under each tool's results |
| `NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE` | empty | Ad unit inside guides |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Formspree form | Where the contact form posts |

## Turning on AdSense

1. In AdSense, add the site `steadyfee.pages.dev`.
2. Create `.env.local` with `NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-…` (your own ID) and run `npm run deploy`. The script tag, the `google-adsense-account` verification tag and `ads.txt` are then on every page.
3. In AdSense → Privacy & messaging, publish the European regulations (GDPR) message for the site: it is the certified consent banner the privacy policy describes. The footer's "Cookie settings" link reopens it.
4. After approval, optionally create ad units and set the two slot variables. With no slots, Auto ads still work from the script alone.

## Custom domain (optional, paid)

The project runs free on `steadyfee.pages.dev`. To move to a domain: buy it, add it under Cloudflare Pages → steadyfee → Custom domains, set `NEXT_PUBLIC_SITE_URL`, update the canonical and `og:` URLs in `public/index.html`, and redeploy. RDAP showed steadyfee.com, .io, .co and .app unregistered on 15 December 2026; check again before buying.

## Maintaining it

- Every December: review the guides' legal summaries (late payment rules) against their sources, update `updated` dates.
- Add a guide: append to `src/content/guides.ts`; it is picked up by the index, the sitemap and the footer.
- Add a tool: put the maths in `src/lib/calc.ts` with tests, the component in `src/components/tools/`, the text in `src/content/tools.ts`, the route in `src/app/(site)/<slug>/page.tsx`, and the entry in `src/lib/nav.ts`.
- Run `npm run check` before every deploy.
