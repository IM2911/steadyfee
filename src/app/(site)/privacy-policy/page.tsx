import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Steadyfee handles personal data: tools that run in your browser, local storage, contact messages, hosting and, when enabled, Google AdSense.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" path="/privacy-policy">
      <h2>Who is responsible</h2>
      <p>
        This website ({SITE.url}) is run by {SITE.operator.name}, an individual based in {SITE.operator.location}, who is the data controller under the EU General Data Protection Regulation
        (GDPR), Spain&apos;s Organic Law 3/2018 (LOPDGDD) and, for visitors in the United Kingdom, the UK GDPR. You can contact the controller about privacy through the{" "}
        <Link href="/contact">contact page</Link>.
      </p>

      <h2>The tools run in your browser</h2>
      <p>
        Rates, quotes, invoices and every other value you enter are processed in your browser. They are not sent to us or to anyone else. That includes names, addresses and tax numbers you type
        into the invoice or quote tools.
      </p>

      <h2>Local storage</h2>
      <p>
        To keep your work between visits, each tool saves what you typed in your browser&apos;s local storage, on your device only, under keys that start with <code>steadyfee:</code>. We cannot read
        it. It stays until you press &ldquo;Clear all&rdquo; in a tool or clear this site&apos;s data in your browser. This storage is strictly necessary for a feature you use and is not used for
        tracking.
      </p>

      <h2>Contact messages</h2>
      <p>
        If you use the contact form, we receive your name, email address and message and use them only to reply. The form is delivered by Formspree, a form service acting on our behalf. Messages
        are kept for {SITE.contactRetention} and then deleted, unless we need them longer to deal with your request. The legal basis is our legitimate interest in answering you (Article
        6(1)(f) GDPR). We never sell your data or use it for marketing.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is served by Cloudflare, which processes technical data such as IP addresses and request details on our behalf to deliver pages and protect the site against abuse. We do not use
        these logs to identify or profile visitors. Fonts are served from this site, not from Google Fonts.
      </p>

      <h2>Advertising</h2>
      <p>
        The site may be funded by advertising served through Google AdSense. While advertising is switched on, Google and its partners may use cookies and similar technologies to show and measure
        ads and, with your consent, to personalise them. Visitors in the European Economic Area, the United Kingdom and Switzerland are asked for consent through Google&apos;s consent message, a
        consent platform certified under the IAB Transparency and Consent Framework, and can refuse as easily as accept. The legal basis for advertising cookies is your consent (Article 6(1)(a) GDPR
        and Article 22.2 of Spain&apos;s LSSI-CE). You can change your choice at any time from <Link href="/cookie-settings">cookie settings</Link>. Google explains its use of data in{" "}
        <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">
          How Google uses information from sites that use its services
        </a>
        , and you can opt out of personalised ads in{" "}
        <a href="https://adssettings.google.com" rel="noopener" target="_blank">
          Google&apos;s ad settings
        </a>
        . Which cookies are used is listed in the <Link href="/cookie-policy">cookie policy</Link>.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you can ask to access, correct or delete your personal data, restrict or object to its use, and receive a copy of it. You can also complain to a supervisory
        authority: in Spain the Agencia Española de Protección de Datos (aepd.es), in the UK the Information Commissioner&apos;s Office (ico.org.uk). To exercise a right, use the{" "}
        <Link href="/contact">contact page</Link>; we reply within one month.
      </p>

      <h2>Children</h2>
      <p>The site is meant for adults running a business and does not knowingly collect data from children.</p>

      <h2>Changes</h2>
      <p>We will post any change on this page and update the date at the top.</p>
    </LegalPage>
  );
}
