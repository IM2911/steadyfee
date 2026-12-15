import { Breadcrumbs } from "@/components/ui";
import { SITE } from "@/lib/site";

export function LegalPage({ title, path, updated = SITE.lastReviewed, children }: { title: string; path: string; updated?: string; children: React.ReactNode }) {
  return (
    <div className="wrap-page pt-8 sm:pt-10">
      <Breadcrumbs items={[{ name: title, href: path }]} />
      <article className="mt-6">
        <h1 className="text-[40px] sm:text-[60px]">{title}</h1>
        <p className="mt-3 text-sm text-ink-muted">
          Last updated: <time dateTime={updated}>{new Date(`${updated}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
        </p>
        <div className="prose-sf mt-10">{children}</div>
      </article>
    </div>
  );
}
