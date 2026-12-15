"use client";

import Link from "next/link";
import { ADSENSE_CLIENT } from "@/lib/adsense";

/** Opens Google's consent message (AdSense Privacy & messaging, an IAB TCF certified CMP) again. */
export function reopenConsent() {
  const fc = (window.googlefc = window.googlefc || {});
  fc.callbackQueue = fc.callbackQueue || [];
  fc.callbackQueue.push({ CONSENT_DATA_READY: () => window.googlefc?.showRevocationMessage?.() });
}

/**
 * The footer's link to cookie choices. With AdSense on it reopens Google's consent message in place;
 * without ads there is nothing to consent to, so it goes to the cookie settings page, which says so.
 */
export function PrivacySettingsLink({ className = "draw" }: { className?: string }) {
  if (!ADSENSE_CLIENT) {
    return (
      <Link href="/cookie-settings" className={className}>
        Cookie settings
      </Link>
    );
  }
  return (
    <button type="button" onClick={reopenConsent} className={className}>
      Cookie settings
    </button>
  );
}
