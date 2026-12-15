"use client";

import { useEffect, useState } from "react";
import { reopenConsent } from "@/components/PrivacySettingsLink";
import { ADSENSE_CLIENT } from "@/lib/adsense";

/** Two real controls: Google's consent message (when ads are on) and clearing the tools' saved data. */
export function CookieSettingsPanel() {
  const [count, setCount] = useState<number | null>(null);
  const [cleared, setCleared] = useState(false);

  const countKeys = () => {
    try {
      return Object.keys(window.localStorage).filter((k) => k.startsWith("steadyfee:")).length;
    } catch {
      return 0;
    }
  };
  // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser storage once after mount
  useEffect(() => setCount(countKeys()), []);

  const clear = () => {
    try {
      Object.keys(window.localStorage)
        .filter((k) => k.startsWith("steadyfee:"))
        .forEach((k) => window.localStorage.removeItem(k));
    } catch {
      /* storage blocked: nothing saved */
    }
    setCount(countKeys());
    setCleared(true);
  };

  return (
    <>
      <h2>Advertising consent</h2>
      {ADSENSE_CLIENT ? (
        <>
          <p>Open Google&apos;s consent message to accept, refuse or adjust advertising cookies. Your new choice applies straight away.</p>
          <button type="button" className="btn btn-primary" onClick={reopenConsent}>
            Change my consent
          </button>
        </>
      ) : (
        <p>Advertising is not switched on, so this site sets no advertising cookies and there is nothing to consent to.</p>
      )}

      <h2>Data saved by the tools</h2>
      <p>
        {count === null
          ? "Checking this browser…"
          : count === 0
            ? "No tool data is saved in this browser."
            : `${count} ${count === 1 ? "tool has" : "tools have"} saved data in this browser: your rate inputs, invoices or quotes.`}
      </p>
      <button type="button" className="btn btn-secondary" onClick={clear} disabled={count === 0}>
        Delete saved tool data
      </button>
      <p role="status">{cleared && count === 0 ? "Deleted. The tools will start from their examples." : ""}</p>
    </>
  );
}
