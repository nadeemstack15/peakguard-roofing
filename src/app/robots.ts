import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * robots.txt — generated from siteConfig so the Sitemap: line always
 * points at the real production host. Previously a static
 * public/robots.txt pointing at peakguardroofing.com (not our domain).
 * /thank-you stays disallowed (it is also noindex).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/thank-you",
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
