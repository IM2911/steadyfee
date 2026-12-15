import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { GUIDES } from "@/content/guides";
import { TOOLS } from "@/lib/nav";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who runs Steadyfee, how the tools are built and tested, how the site is funded and how to report a mistake.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title="About Steadyfee" path="/about">
      <p>
        {SITE.name} is a free set of {TOOLS.length} tools and {GUIDES.length} guides for freelancers and independent professionals who price their own work: designers, developers, writers,
        translators, photographers, consultants and anyone else who sends invoices instead of receiving a payslip.
      </p>
      <p>The idea is simple. Most freelancers underprice because they start from a salary, forget the hours no client pays for, and never write the sums down. The tools do those sums in the open.</p>

      <h2>How the tools work</h2>
      <ul>
        <li>
          <strong>Everything runs in your browser.</strong> What you type is never sent to us. Values are saved in your browser&apos;s local storage so they are there next time, and you can clear
          them at any time.
        </li>
        <li>
          <strong>Formulas on the page.</strong> Every tool shows the formula it uses and a worked example, so you can check the result by hand.
        </li>
        <li>
          <strong>Tested code.</strong> The calculations are separate from the interface and covered by automated tests, including invalid and edge-case input.
        </li>
        <li>
          <strong>No account, no trial, no paywall.</strong> The tools are free to use.
        </li>
      </ul>

      <h2>Editorial standards</h2>
      <ul>
        <li>Every number in a guide can be reproduced with the tool it links to.</li>
        <li>Rules of thumb (a billable share, a contingency, a tax set-aside) are labelled as such, never presented as facts about you.</li>
        <li>Statements about the law, such as late-payment rules, link to the official source and are reviewed when we update the guide.</li>
        <li>Nothing on the site is tax, legal or accounting advice. Where it matters, we say so and point to the right authority.</li>
      </ul>

      <h2>Who runs it</h2>
      <p>
        {SITE.name} is an independent project run by {SITE.operator.name}, based in {SITE.operator.location}. We do not claim accounting or legal qualifications; instead every method is shown
        in full so you can judge it yourself.
      </p>

      <h2>How the site is paid for</h2>
      <p>
        The tools are free. The site may show advertising through Google AdSense in clearly marked spaces, never inside a tool or between its inputs and results. Advertising never changes what a
        tool calculates. See the <Link href="/privacy-policy">privacy policy</Link> and the <Link href="/cookie-policy">cookie policy</Link>.
      </p>

      <h2>Found a mistake?</h2>
      <p>
        Accuracy comes first. If a result, a formula or a sentence looks wrong, <Link href="/contact">tell us</Link> which tool or guide, what you entered and what you expected.
      </p>
    </LegalPage>
  );
}
