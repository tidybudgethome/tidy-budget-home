"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Reserved ad space. The fixed min-height stops the page from jumping
 * when the ad loads (good for Core Web Vitals / CLS).
 *
 * - No client ID or slot ID: renders nothing.
 * - With a client ID and a slot ID: renders a responsive AdSense unit.
 */
export default function AdSlot({
  slot = "",
  minHeight = 280,
  label = "Advertisement",
}: {
  slot?: string;
  minHeight?: number;
  label?: string;
}) {
  const ref = useRef<HTMLModElement>(null);
  const enabled = Boolean(site.adsenseClient && slot);

  useEffect(() => {
    if (!enabled || !ref.current || ref.current.dataset.adsbygoogleStatus) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blockers */
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="ad-slot no-print my-10" style={{ minHeight }}>
      <p className="mb-1 text-center text-[10px] uppercase tracking-widest text-muted">{label}</p>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: "block", minHeight }}
        data-ad-client={site.adsenseClient}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
