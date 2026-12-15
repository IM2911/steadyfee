import { AD_SLOTS, ADSENSE_CLIENT, type AdPlacement } from "@/lib/adsense";
import { AdUnit } from "./AdUnit";

/**
 * A fixed ad placement. Renders a responsive AdSense unit only when the publisher ID and this
 * placement's slot ID are both real (src/lib/adsense.ts); otherwise nothing at all, so there is never
 * an empty box or a fake ad. Placements sit below a tool's results or between article sections,
 * never between a tool's inputs and its results.
 */
export function AdSlot({ placement }: { placement: AdPlacement }) {
  const slot = AD_SLOTS[placement];
  if (!ADSENSE_CLIENT || !slot) return null;
  return (
    <div className="no-print my-10 min-h-[120px]" data-ad-placement={placement}>
      <p className="label mb-2">Advertisement</p>
      <AdUnit client={ADSENSE_CLIENT} slot={slot} />
    </div>
  );
}
