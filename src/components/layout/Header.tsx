import Link from "next/link";
import { Menu } from "lucide-react";
import { NAV } from "@/lib/nav";
import { Logo } from "./Logo";

/**
 * The home page's kit nav (nav-centre) rebuilt for the inner pages: fixed height, opaque, one hairline,
 * the words in the middle and the main action as the one button. The logo is a plain <a>: "/" is the
 * static public/index.html, not a Next.js route, so it must load as a full page.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="wrap-page relative flex h-[72px] items-center justify-between gap-4">
        <a href="/" aria-label="Steadyfee home" className="shrink-0">
          <Logo />
        </a>
        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="draw px-3 py-2 text-[15px] font-medium text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/freelance-rate-calculator" className="btn btn-primary hidden sm:inline-flex">
            Find your hourly rate
          </Link>
          <details className="relative md:hidden">
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg border border-line-strong text-ink [&::-webkit-details-marker]:hidden">
              <Menu aria-hidden className="size-5" />
              <span className="sr-only">Open menu</span>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-14 w-64 rounded-xl border border-line bg-canvas p-2">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="flex min-h-11 items-center rounded-md px-3 text-base hover:bg-surface">
                  {n.label}
                </Link>
              ))}
              <Link href="/freelance-rate-calculator" className="flex min-h-11 items-center rounded-md px-3 text-base font-medium hover:bg-surface sm:hidden">
                Find your hourly rate
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
