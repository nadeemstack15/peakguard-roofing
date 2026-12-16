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
 * - `siteUrl` is the LIVE production URL on Vercel
 *   (https://roofing-website-sooty.vercel.app). Update it when a custom
 *   domain is purchased and connected. It must never point at
 *   peakguardroofing.com — that domain is registered to someone else.
 * - `ga4MeasurementId` / `gtmId` are EMPTY on purpose. The site emits no
 *   Google Analytics or Tag Manager snippet until a real ID is set here.
 * - `address` is EMPTY on purpose. Do NOT invent a business address.
 */

export const siteConfig = {
  /** Brand name — change this one value to rebrand the whole site. */
  brandName: "PeakGuard Roofing",
  brandShort: "PeakGuard",
  tagline: "Reliable Roofing Solutions for Your Home",

  /** Live production URL (Vercel). Point this at the purchased custom
   *  domain the day it is bought and connected — canonicals, OG tags,
   *  sitemap, robots.txt and JSON-LD all follow this one value.
   *  NOTE: peakguardroofing.com is NOT owned by us (registered to someone
   *  else) — never point siteUrl there. */
  siteUrl: "https://roofing-website-sooty.vercel.app",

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
   * LeadSmart integration.
   * The estimate FORM is live code (installed 16 Dec 2026 from the exact
   * embed LeadSmart issued): category 15 (Roofing), funnel 3. The button
   * href and embed script are built from these values in
   * src/components/LeadSmartButton.tsx and src/app/layout.tsx — change
   * them here only. The tracking number is still NOT set: the phone on
   * the site remains the placeholder until LeadSmart issues a number.
   * See README.md "LeadSmart integration".
   */
  leadSmart: {
    /** LeadSmart tracking number (replaces `phoneDisplay` when set). */
    trackingNumber: "",
    /** LeadSmart campaign / routing ID for form submissions. */
    campaignId: "",
    /** LeadSmart webhook / postback URL for form leads. */
    webhookUrl: "",
    /** Form embed API key (from the LeadSmart-issued embed code). */
    formApiKey: "77030701545247f5e77400a12de4d6965400710c",
    /** Form embed affiliate source. */
    formAffiliateSource: "muhammadnhrt1",
    /** Form category: 15 = Roofing. */
    formCategory: 15,
    /** Form funnel. */
    formFunnel: 3,
  },

  /**
   * Service areas — the nationwide coverage model.
   * These 31 states have a real state page at /service-areas/[state]/ plus
   * a marker on /map/. They are NOT offices: PeakGuard does not claim a
   * physical office in any city or state. `cities` are the metros around
   * which local roofing partners work; exact coverage is always confirmed
   * by ZIP code. The remaining 19 states are added gradually.
   */
  serviceAreas: [
    { state: "Texas", cities: ["Dallas–Fort Worth", "Houston", "San Antonio", "Austin"] },
    { state: "Florida", cities: ["Miami", "Orlando", "Tampa", "Jacksonville"] },
    { state: "California", cities: ["Los Angeles", "San Diego", "San Francisco Bay Area", "Sacramento"] },
    { state: "New York", cities: ["New York City", "Buffalo", "Rochester", "Albany"] },
    { state: "Pennsylvania", cities: ["Philadelphia", "Pittsburgh", "Allentown", "Harrisburg"] },
    { state: "Illinois", cities: ["Chicago", "Springfield", "Rockford", "Naperville"] },
    { state: "Ohio", cities: ["Columbus", "Cleveland", "Cincinnati", "Toledo"] },
    { state: "Georgia", cities: ["Atlanta", "Savannah", "Augusta", "Columbus"] },
    { state: "North Carolina", cities: ["Charlotte", "Raleigh", "Greensboro", "Wilmington"] },
    { state: "Michigan", cities: ["Detroit", "Grand Rapids", "Ann Arbor", "Lansing"] },
    { state: "New Jersey", cities: ["Newark", "Jersey City", "Trenton", "Atlantic City"] },
    { state: "Virginia", cities: ["Virginia Beach", "Richmond", "Norfolk", "Arlington"] },
    { state: "Washington", cities: ["Seattle", "Spokane", "Tacoma", "Bellevue"] },
    { state: "Arizona", cities: ["Phoenix", "Tucson", "Mesa", "Scottsdale"] },
    { state: "Massachusetts", cities: ["Boston", "Worcester", "Springfield", "Cambridge"] },
    { state: "Tennessee", cities: ["Nashville", "Memphis", "Knoxville", "Chattanooga"] },
    { state: "Indiana", cities: ["Indianapolis", "Fort Wayne", "Evansville", "South Bend"] },
    { state: "Maryland", cities: ["Baltimore", "Annapolis", "Columbia", "Frederick"] },
    { state: "Missouri", cities: ["Kansas City", "St. Louis", "Springfield", "Columbia"] },
    { state: "Wisconsin", cities: ["Milwaukee", "Madison", "Green Bay", "Kenosha"] },
    { state: "Colorado", cities: ["Denver", "Colorado Springs", "Aurora", "Fort Collins"] },
    { state: "Minnesota", cities: ["Minneapolis", "St. Paul", "Rochester", "Duluth"] },
    { state: "South Carolina", cities: ["Charleston", "Columbia", "Greenville", "Myrtle Beach"] },
    { state: "Alabama", cities: ["Birmingham", "Huntsville", "Montgomery", "Mobile"] },
    { state: "Louisiana", cities: ["New Orleans", "Baton Rouge", "Shreveport", "Lafayette"] },
    { state: "Kentucky", cities: ["Louisville", "Lexington", "Bowling Green", "Owensboro"] },
    { state: "Oregon", cities: ["Portland", "Salem", "Eugene", "Bend"] },
    { state: "Oklahoma", cities: ["Oklahoma City", "Tulsa", "Norman", "Broken Arrow"] },
    { state: "Connecticut", cities: ["Bridgeport", "Hartford", "New Haven", "Stamford"] },
    { state: "Utah", cities: ["Salt Lake City", "Provo", "Ogden", "St. George"] },
    { state: "Nevada", cities: ["Las Vegas", "Reno", "Henderson", "Sparks"] },
  ] as { state: string; cities: string[] }[],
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

/**
 * LeadSmart estimate-form button href — byte-for-byte the URL from the
 * embed code LeadSmart issued (protocol-relative on purpose).
 */
export function leadSmartFormHref(): string {
  const { formApiKey, formAffiliateSource, formCategory, formFunnel } =
    siteConfig.leadSmart;
  return `//leads.leadsmartinc.com/?api_key=${formApiKey}&affiliate_source=${formAffiliateSource}&category=${formCategory}&funnel=${formFunnel}&buttons=btn-success&step=1`;
}

/**
 * LeadSmart embed script (the exact document.write snippet LeadSmart
 * issued). It must run during initial HTML parsing in <head> — see
 * src/app/layout.tsx. Do not load it async/deferred: document.write
 * after parsing would wipe the page.
 */
export function leadSmartEmbedScript(): string {
  const { formApiKey, formAffiliateSource } = siteConfig.leadSmart;
  return (
    `var po_host=(("https:"==document.location.protocol)?"https://":"http://");` +
    `document.write(unescape("%3Cscript src='"+po_host+"leads.leadsmartinc.com/js/embed/embed.js?apikey=${formApiKey}&affiliate_source=${formAffiliateSource}&buttons=btn-success' type='text/javascript'%3E%3C/script%3E"));`
  );
}
