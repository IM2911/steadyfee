import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using Steadyfee's free tools and guides: estimates, not advice; your responsibility for invoices you send; content and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" path="/terms">
      <p>
        These terms apply to {SITE.url}, run by {SITE.operator.name} ({SITE.operator.location}). By using the site you accept them. If you do not, please do not use it.
      </p>

      <h2>Free tools, no account</h2>
      <p>The tools and guides are free to use for personal and business purposes. No account is needed and none is offered.</p>

      <h2>Estimates, not advice</h2>
      <p>
        Results are estimates based on the values you enter and the formulas shown on each page. They are not tax, legal, accounting or financial advice. Tax figures in particular are planning
        figures that you choose; your actual tax depends on the rules where you live and work. For decisions that matter, check with a qualified adviser.
      </p>

      <h2>Your invoices and quotes</h2>
      <p>
        You are responsible for the documents you make with the invoice and quote tools, including their content, numbering and compliance with the invoicing and tax rules that apply to you. The
        tools help you lay them out; they do not check them against any law.
      </p>

      <h2>Data you enter</h2>
      <p>
        What you type is processed and stored in your browser only, as the <Link href="/privacy-policy">privacy policy</Link> explains. Clearing your browser data deletes it; keep copies of the
        documents you send.
      </p>

      <h2>Content</h2>
      <p>
        The text, code and design of this site belong to {SITE.name} unless stated otherwise. You may link to any page and quote short passages with a link back. Please do not republish whole
        guides.
      </p>

      <h2>Liability</h2>
      <p>
        We work to keep the tools correct and the guides current, but the site is provided as it is, without warranties. To the extent the law allows, we are not liable for losses arising from
        the use of the site or reliance on its results. Nothing in these terms limits liability that cannot be limited by law, including your rights as a consumer.
      </p>

      <h2>Links and advertising</h2>
      <p>The site links to official sources and may show advertising. We are not responsible for the content of other websites or advertisers.</p>

      <h2>Law</h2>
      <p>These terms are governed by Spanish law. If you are a consumer, you also keep the protection of the mandatory law of the country where you live.</p>

      <h2>Changes</h2>
      <p>
        We may update these terms and will change the date at the top when we do. Questions: <Link href="/contact">contact us</Link>.
      </p>
    </LegalPage>
  );
}
