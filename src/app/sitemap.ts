import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { STATE_PAGES } from "@/data/states";

/**
 * Sitemap — generated from siteConfig + the state data, so it always
 * matches the live site. Previously a hand-edited public/sitemap.xml
 * that still pointed at peakguardroofing.com (a domain we do not own).
 * When a new state page is added to src/data/states.ts it appears here
 * automatically. /thank-you is intentionally excluded (noindex page).
 *
 * lastModified is a fixed date string (not `new Date()`) so the sitemap
 * prerenders as static content at build time instead of regenerating
 * on every request.
 */
const LAST_MODIFIED = "2026-12-13";

const STATIC_PAGES: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/get-a-free-estimate", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/roof-replacement", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/roof-repair", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/roof-leak-repair", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/gutter-installation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/flat-roofing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/roof-inspection", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/storm-damage-roof-repair", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/hail-damage-roof-repair", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/metal-roofing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/commercial-roofing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/service-areas", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
  { path: "/map", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const staticUrls: MetadataRoute.Sitemap = STATIC_PAGES.map((p) => ({
    url: `${base}${p.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
  const stateUrls: MetadataRoute.Sitemap = STATE_PAGES.map((s) => ({
    url: `${base}/service-areas/${s.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...staticUrls, ...stateUrls];
}
