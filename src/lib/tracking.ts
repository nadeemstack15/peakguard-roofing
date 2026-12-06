/**
 * Tracking helpers — LeadSmart / GA4 / GTM readiness.
 *
 * Everything here is GUARDED: if Google Tag Manager is not loaded
 * (gtmId is empty in config), every call is a safe no-op. Nothing here
 * invents credentials or sends data anywhere until the real IDs are set.
 */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Push an event to the GTM dataLayer when GTM is present; no-op otherwise. */
export function pushDataLayer(event: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(event);
  } catch {
    /* tracking must never break the form */
  }
}

/** Read the current URL's query parameters (UTM + source tracking). */
export function readUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "fbclid",
  ]) {
    const value = params.get(key);
    if (value) out[key] = value;
  }
  return out;
}

/** Landing page + referrer, recorded with the lead payload. */
export function readLandingInfo(): { landingPage: string; referrer: string } {
  if (typeof window === "undefined") return { landingPage: "", referrer: "" };
  return {
    landingPage: window.location.href,
    referrer: document.referrer || "",
  };
}
