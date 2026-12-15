import type { Metadata } from "next";
import { LinkCard, PageHead } from "@/components/ui";
import { GUIDES } from "@/content/guides";

export const metadata: Metadata = {
  title: "Guides to Freelance Pricing and Invoicing",
  description: "Practical guides for freelancers: setting your hourly rate, choosing a pricing model, writing quotes, invoicing, margins, retainers and payment terms.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "Guides", href: "/guides" }]}
        title="Guides to pricing your work and getting paid"
        lead="How to set a rate that covers your life, quote a project, invoice it and get the money on time. Every example can be checked with our tools."
      />
      <ul className="wrap-page mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <LinkCard href={`/guides/${g.slug}`} title={g.title} line={g.summary} />
          </li>
        ))}
      </ul>
    </>
  );
}
