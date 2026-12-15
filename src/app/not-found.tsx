import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap-page flex-1 py-24">
        <p className="label">Error 404</p>
        <h1 className="mt-3 text-[40px] sm:text-[60px]">This page is not on Steadyfee</h1>
        <p className="mt-5 max-w-xl text-lg text-ink-muted">The address may be mistyped, or the page has moved. The tools and guides are one click away.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/tools" className="btn btn-primary">
            See all tools
          </Link>
          <Link href="/guides" className="btn btn-secondary">
            Read the guides
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
