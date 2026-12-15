import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { ADSENSE_CLIENT } from "@/lib/adsense";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies and browser storage Steadyfee uses, why, and how to change your choice.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie policy" path="/cookie-policy">
      <h2>What we store ourselves</h2>
      <p>Steadyfee sets no cookies of its own and uses no analytics or social-media tracking.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Purpose</th>
              <th>Kept</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>steadyfee:*</code>
              </td>
              <td>Local storage (this site)</td>
              <td>Saves what you typed in each tool so it is there next time. Strictly necessary for a feature you use; never sent to us.</td>
              <td>Until you clear it</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Advertising cookies</h2>
      <p>
        {ADSENSE_CLIENT
          ? "Advertising is switched on. Google AdSense and its partners may set cookies such as __gads, __gpi and IDE to deliver and measure ads and, with your consent, to personalise them. Google's consent message stores your choice in cookies such as FCCDCF and FCNEC."
          : "Advertising is not switched on at the moment, so no advertising cookies are set. If we turn on Google AdSense, this section will list the cookies it uses and you will be asked for consent where the law requires it."}{" "}
        Google keeps a full list in its{" "}
        <a href="https://policies.google.com/technologies/cookies" rel="noopener" target="_blank">
          overview of cookies
        </a>
        .
      </p>

      <h2>Changing your choice</h2>
      <p>
        Open <Link href="/cookie-settings">cookie settings</Link> at any time, or block and delete cookies in your browser. The tools keep working without any cookies.
      </p>
    </LegalPage>
  );
}
