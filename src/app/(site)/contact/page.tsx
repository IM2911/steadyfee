import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Breadcrumbs } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Report a mistake in a tool or guide, suggest a new tool or get in touch with Steadyfee.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="wrap-page pt-8 sm:pt-10">
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
      <div className="mt-6 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="text-[40px] sm:text-[60px]">Contact Steadyfee</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">Tell us about a mistake, a tool you would like, or anything else. The most useful reports name the tool, the values you entered and what you expected.</p>
          <ul className="mt-8 space-y-3 text-[16px] leading-relaxed">
            <li>We cannot give advice on your own taxes, contracts or a dispute with a client.</li>
            <li>
              Messages are kept for {SITE.contactRetention} and handled as the <Link href="/privacy-policy" className="link">privacy policy</Link> describes.
            </li>
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm endpoint={SITE.contactFormEndpoint} />
        </div>
      </div>
    </div>
  );
}
