import Link from "next/link";
import { absoluteUrl } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export interface Crumb {
  name: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden>/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-ink">
                  {c.name}
                </span>
              ) : c.href === "/" ? (
                // The home page is a static file (public/index.html), so it loads as a full page.
                <a href={c.href} className="draw">
                  {c.name}
                </a>
              ) : (
                <Link href={c.href} className="draw">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.href) })),
        }}
      />
    </>
  );
}

export function PageHead({ crumbs, title, lead, children }: { crumbs: Crumb[]; title: string; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="wrap-page pt-8 sm:pt-10">
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 max-w-4xl text-[40px] sm:text-[60px]">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl">{lead}</p>}
      {children}
    </div>
  );
}

export function ArrowIcon({ className = "arrow size-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6h8" />
      <path d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

export function LinkCard({ href, title, line, label }: { href: string; title: string; line: string; label?: string }) {
  return (
    <Link href={href} className="card group flex h-full flex-col p-6">
      {label && <span className="label">{label}</span>}
      <span className="mt-1 text-xl font-medium tracking-tight">{title}</span>
      <span className="mt-2 text-base leading-relaxed text-ink-muted">{line}</span>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-medium">
        Open <ArrowIcon className="size-3 transition-transform group-hover:translate-x-[3px]" />
      </span>
    </Link>
  );
}
