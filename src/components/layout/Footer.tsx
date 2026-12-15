import Link from "next/link";
import { PrivacySettingsLink } from "@/components/PrivacySettingsLink";
import { TOOLS } from "@/lib/nav";
import { GUIDES } from "@/content/guides";
import { SITE } from "@/lib/site";
import { LogoMark } from "./Logo";

const COLUMNS = [
  { title: "Tools", links: TOOLS.map((t) => ({ href: `/${t.slug}`, label: t.short })) },
  { title: "Guides", links: [...GUIDES.slice(0, 4).map((g) => ({ href: `/guides/${g.slug}`, label: g.navLabel })), { href: "/guides", label: "All guides" }] },
  {
    title: "Steadyfee",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy-policy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/cookie-policy", label: "Cookies" },
    ],
  },
];

/** The home page's footer (footer-statement on the lit sky ground), rebuilt for the inner pages. */
export function Footer() {
  return (
    <footer className="mx-2 mb-2 mt-24 rounded-[20px] bg-sky text-sky-ink">
      <div className="wrap-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <a href="/" className="inline-flex items-center gap-3 font-display text-3xl tracking-tight">
            <LogoMark className="size-8" />
            {SITE.name}
          </a>
          <p className="mt-4 max-w-sm text-base leading-relaxed">Free pricing and invoice tools for freelancers. No account, and your numbers stay in your browser.</p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
            <h2 className="text-[13px] font-medium text-[#4d5964]">{col.title}</h2>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="draw text-[15px]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-[#25303a]/15">
        <div className="wrap-page flex flex-col gap-2 py-6 text-[13px] text-[#4d5964] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE.name} ·{" "}
            <Link href="/privacy-policy" className="draw">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="draw">
              Terms
            </Link>{" "}
            · <PrivacySettingsLink />
          </p>
          <p>Estimates only. Not tax, legal or accounting advice.</p>
        </div>
      </div>
    </footer>
  );
}
