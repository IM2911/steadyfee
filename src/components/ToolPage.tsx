import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { ArrowIcon, JsonLd, PageHead } from "@/components/ui";
import { getGuide } from "@/content/guides";
import { TOOL_CONTENT } from "@/content/tools";
import { TOOLS, type ToolSlug } from "@/lib/nav";
import { absoluteUrl, SITE } from "@/lib/site";

export function toolMetadata(slug: ToolSlug) {
  const c = TOOL_CONTENT[slug];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: c.metaTitle, description: c.metaDescription, url: `/${slug}` },
  };
}

/** The shell around every tool: heading, the tool, how it works, the formula, FAQ and related reading. */
export function ToolPage({ slug, children }: { slug: ToolSlug; children: React.ReactNode }) {
  const c = TOOL_CONTENT[slug];
  const tool = TOOLS.find((t) => t.slug === slug)!;
  const others = TOOLS.filter((t) => t.slug !== slug).slice(0, 3);
  return (
    <>
      <div className="no-print">
  <PageHead crumbs={[{ name: "Tools", href: "/tools" }, { name: tool.name, href: `/${slug}` }]} title={c.h1} lead={c.lead} />
      </div>
      <div className="wrap-page mt-10">{children}</div>
      <div className="wrap-page">
        <AdSlot placement="below-tool" />
      </div>

      <div className="no-print wrap-page mt-20 grid gap-16 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="how-h">
          <h2 id="how-h" className="text-[32px] sm:text-[40px]">
            How to use it
          </h2>
          <ol className="mt-6 grid gap-4">
            {c.howTo.map((step, i) => (
              <li key={i} className="grid grid-cols-[32px_1fr] gap-3 text-[17px] leading-relaxed">
                <span className="tabular flex size-8 items-center justify-center rounded-full bg-mint text-[14px] font-medium">{i + 1}</span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
          {c.formula && (
            <>
              <h2 className="mt-14 text-[32px] sm:text-[40px]">The formula</h2>
              <pre className="formula mt-6 text-[15px]">{c.formula}</pre>
            </>
          )}
          {c.example && (
            <>
              <h3 className="mt-10 text-xl">{c.example.title}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[17px] leading-relaxed">
                {c.example.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </>
          )}
          <ul className="mt-8 space-y-3 text-[15px] leading-relaxed text-ink-muted">
            {c.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>

        <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="read-h">
          <h2 id="read-h" className="text-[13px] font-medium text-ink-muted">
            Read next
          </h2>
          <ul className="mt-3 grid gap-3">
            {c.guides.map((g) => {
              const guide = getGuide(g);
              return guide ? (
                <li key={g}>
                  <Link href={`/guides/${g}`} className="card group block p-5">
                    <span className="block text-[17px] font-medium tracking-tight">{guide.title}</span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[14px] text-ink-muted">
                      Read the guide <ArrowIcon className="size-3 transition-transform group-hover:translate-x-[3px]" />
                    </span>
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </aside>
      </div>

      <section className="no-print wrap-page mt-20" aria-labelledby="faq-h">
        <h2 id="faq-h" className="text-[32px] sm:text-[40px]">
          Questions
        </h2>
        <div className="mt-8 grid gap-x-12 md:grid-cols-2">
          {c.faqs.map((f) => (
            <div key={f.q} className="border-b border-line py-6">
              <h3 className="text-lg">{f.q}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="no-print wrap-page mt-20" aria-labelledby="more-h">
        <h2 id="more-h" className="text-[32px] sm:text-[40px]">
          More tools
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {others.map((t) => (
            <li key={t.slug}>
              <Link href={`/${t.slug}`} className="card group flex h-full flex-col p-6">
                <span className="text-xl font-medium tracking-tight">{t.name}</span>
                <span className="mt-2 text-base leading-relaxed text-ink-muted">{t.line}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-medium">
                  Open the tool <ArrowIcon className="size-3 transition-transform group-hover:translate-x-[3px]" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.name,
          url: absoluteUrl(`/${slug}`),
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any (web browser)",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
          description: c.metaDescription,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
