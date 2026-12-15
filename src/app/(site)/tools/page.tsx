import type { Metadata } from "next";
import { LinkCard, PageHead } from "@/components/ui";
import { TOOLS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Free Tools for Freelancers",
  description: "Six free tools for freelancers: hourly and day rate calculator, invoice generator, project quotes, margin and markup, retainers and a rate converter.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "Tools", href: "/tools" }]}
        title="Six free tools for pricing and getting paid"
        lead="Each one runs in your browser, needs no account and keeps what you type on this device. Start with your rate; the others build on it."
      />
      <ul className="wrap-page mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((t, i) => (
          <li key={t.slug}>
            <LinkCard href={`/${t.slug}`} title={t.name} line={t.line} label={i === 0 ? "Start here" : undefined} />
          </li>
        ))}
      </ul>
    </>
  );
}
