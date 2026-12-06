/**
 * PeakGuard Roofing — central site configuration.
 *
 * SINGLE SOURCE OF TRUTH: change the brand name, phone, email, or tracking
 * IDs here and the whole site updates. No phone number, email address, or
 * tracking ID is hard-coded in any page or component.
 *
 * PLACEHOLDERS — REPLACE BEFORE LAUNCH:
 * - `phone` is the PLACEHOLDER (800) 555-0100. Replace it with the real
 *   business number or a LeadSmart tracking number. Do NOT publish the
 *   placeholder on a live site or in any directory listing.
 * - `email` is the placeholder info@peakguardroofing.com. Replace it with
 *   the real inbox that will receive estimate requests.
 * - `siteUrl` is the intended domain (not yet registered). Update it when
 *   the domain is purchased and connected.
 * - `ga4MeasurementId` / `gtmId` are EMPTY on purpose. The site emits no
 *   Google Analytics or Tag Manager snippet until a real ID is set here.
 * - `address` is EMPTY on purpose. Do NOT invent a business address.
 */

export const siteConfig = {
  /** Brand name — change this one value to rebrand the whole site. */
  brandName: "PeakGuard Roofing",
  brandShort: "PeakGuard",
  tagline: "Reliable Roofing Solutions for Your Home",

  /** Intended production domain (not yet registered — update after purchase). */
  siteUrl: "https://www.peakguardroofing.com",

  /**
   * PLACEHOLDER phone number — replace with a real number or a LeadSmart
   * tracking number before launch. `phoneHref` is the tel: link value.
   */
  phoneDisplay: "(800) 555-0100",
  phoneHref: "tel:+18005550100",
  /** Digits-only form of the phone, for tracking payloads. */
  phoneDigits: "18005550100",

  /** PLACEHOLDER email — replace with the real inbox before launch. */
  email: "info@peakguardroofing.com",

  /** No physical address — the business is a nationwide referral service. */
  address: "",

  /** Copyright year shown in the footer. Bump it when the calendar turns. */
  copyrightYear: 2026,

  /** Hours shown on the site (general availability, not a guarantee). */
  hoursDisplay: "Mon–Sat, 8:00 AM – 8:00 PM",
  emergencyLine: "24/7 emergency line",

  /** Google Analytics 4 measurement ID (e.g. "G-XXXXXXXXXX"). EMPTY = no snippet. */
  ga4MeasurementId: "",
  /** Google Tag Manager container ID (e.g. "GTM-XXXXXXX"). EMPTY = no snippet. */
  gtmId: "",

  /**
   * LeadSmart integration placeholders.
   * No real LeadSmart credentials exist yet — fill these in when the
   * LeadSmart account is provisioned. See README.md "LeadSmart integration".
   */
  leadSmart: {
    /** LeadSmart tracking number (replaces `phoneDisplay` when set). */
    trackingNumber: "",
    /** LeadSmart campaign / routing ID for form submissions. */
    campaignId: "",
    /** LeadSmart webhook / postback URL for form leads. */
    webhookUrl: "",
  },

  /**
   * Service areas — the nationwide coverage model.
   * This list intentionally starts EMPTY of fake locations: PeakGuard does
   * not claim a physical office in any city or state. Add a genuine service
   * location here only when a real local roofing partner covers it, e.g.
   * { state: "Texas", cities: ["Dallas", "Fort Worth"] }.
   */
  serviceAreas: [] as { state: string; cities: string[] }[],
} as const;

export type SiteConfig = typeof siteConfig;

/** The phone number actually displayed (LeadSmart number wins when set). */
export function activePhoneDisplay(): string {
  return siteConfig.leadSmart.trackingNumber || siteConfig.phoneDisplay;
}

/** The tel: href for the phone actually displayed. */
export function activePhoneHref(): string {
  const raw = siteConfig.leadSmart.trackingNumber || siteConfig.phoneDisplay;
  return `tel:+1${raw.replace(/\D/g, "").slice(-10)}`;
}
