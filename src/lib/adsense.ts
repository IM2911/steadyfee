/**
 * Google AdSense configuration, read at build time.
 *
 *   NEXT_PUBLIC_ADSENSE_CLIENT             ca-pub-… from your AdSense account. Empty (the default) = no ad code at all.
 *   NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOL     ad unit IDs (AdSense → Ads → By ad unit), optional:
 *   NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE     each placement renders only when its slot ID is set.
 *
 * scripts/sync-adsense.mjs writes the same ID into the static home page and public/ads.txt.
 * process.env.NEXT_PUBLIC_* stays written out literally so Next inlines it.
 */

declare global {
  interface Window {
    adsbygoogle?: unknown[];
    googlefc?: { callbackQueue?: unknown[]; showRevocationMessage?: () => void };
  }
}

export type AdPlacement = "below-tool" | "in-article";

function parseClient(raw: string | undefined): string | null {
  const match = (raw ?? "").trim().match(/^(?:ca-)?(pub-\d{16})$/);
  return match ? `ca-${match[1]}` : null;
}

function parseSlot(raw: string | undefined): string | null {
  const value = (raw ?? "").trim();
  return /^\d{6,}$/.test(value) ? value : null;
}

export const ADSENSE_CLIENT = parseClient(process.env.NEXT_PUBLIC_ADSENSE_CLIENT);

export const AD_SLOTS: Record<AdPlacement, string | null> = {
  "below-tool": parseSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOL),
  "in-article": parseSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE),
};

export const ADSENSE_SCRIPT_SRC = ADSENSE_CLIENT ? `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}` : null;
