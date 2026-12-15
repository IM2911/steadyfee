"use client";

import { useEffect, useRef } from "react";

/** One responsive AdSense unit. AdSlot renders it only when the client and slot IDs are real. */
export function AdUnit({ client, slot }: { client: string; slot: string }) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Skip a unit AdSense already filled, so React Strict Mode never requests a second ad.
    if (!el || el.dataset.adsbygoogleStatus) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Blocked by an ad blocker or the script failed: leave the space empty.
    }
  }, [slot]);

  return <ins ref={ref} className="adsbygoogle" style={{ display: "block" }} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />;
}
