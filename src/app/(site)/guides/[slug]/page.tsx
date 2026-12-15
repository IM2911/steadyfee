import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { ArrowIcon, JsonLd, PageHead } from "@/components/ui";
import { getGuide, GUIDES } from "@/content/guides";
import { TOOLS } from "@/lib/nav";
import { absoluteUrl, SITE } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.metaTitle,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.metaTitle, description: g.description, url: `/guides/${g.slug}`, publishedTime: g.published, modifiedTime: g.updated },
  };
}

const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const tools = g.tools.map((s) => TOOLS.find((t) => t.slug === s)).filter((t) => t !== undefined);
  const others = GUIDES.filter((o) => o.slug !== g.slug).slice(0, 3);

  return (
    <>
      <PageHead crumbs={[{ name: "Guides", href: "/guides" }, { name: g.navLabel, href: `/guides/${g.slug}` }]} title={g.title} lead={g.summary}>
        <p className="mt-6 text-sm text-ink-muted">
          By the {SITE.name} team · Updated <time dateTime={g.updated}>{longDate(g.updated)}</time>
        </p>
      </PageHead>

      <div className="wrap-page mt-12 grid gap-16 lg:grid-cols-12">
        <article className="prose-sf lg:col-span-8">
          {g.sections.map((s, i) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
              {s.formula && <pre className="formula">{s.formula}</pre>}
              {s.list &&
                (s.ordered ? (
                  <ol>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ol>
                ) : (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ))}
              {s.table && (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r.join("|")}>
                          {r.map((c, j) => (
                            <td key={j} className="tabular">
                              {c}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {i === 2 && <AdSlot placement="in-article" />}
            </section>
          ))}
          {g.sources.length > 0 && (
            <section>
              <h2>Sources</h2>
              <ul>
                {g.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="noopener" target="_blank">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p className="text-[15px] text-ink-muted">This guide is general information, not tax, legal or financial advice for your situation.</p>
        </article>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 className="text-[13px] font-medium text-ink-muted">Tools for this guide</h2>
            <ul className="mt-3 grid gap-3">
              {tools.map((t) => (
                <li key={t.slug}>
                  <Link href={`/${t.slug}`} className="card group block p-5">
                    <span className="block text-[17px] font-medium tracking-tight">{t.name}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-ink-muted">{t.line}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium">
                      Open the tool <ArrowIcon className="size-3 transition-transform group-hover:translate-x-[3px]" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="wrap-page mt-20" aria-labelledby="more-h">
        <h2 id="more-h" className="text-[32px] sm:text-[40px]">
          More guides
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/guides/${o.slug}`} className="card group flex h-full flex-col p-6">
                <span className="text-xl font-medium tracking-tight">{o.title}</span>
                <span className="mt-2 text-base leading-relaxed text-ink-muted">{o.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          datePublished: g.published,
          dateModified: g.updated,
          mainEntityOfPage: absoluteUrl(`/guides/${g.slug}`),
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />
    </>
  );
}
