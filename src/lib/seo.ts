import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${siteConfig.siteUrl}${opts.path}`;
  const image = opts.image ?? "/images/hero.jpg";
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: siteConfig.brandName,
      type: "website",
      images: [{ url: `${siteConfig.siteUrl}${image}`, alt: opts.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [`${siteConfig.siteUrl}${image}`],
    },
  };
}

/** JSON-LD Organization schema. No address, no phone, no email, no
 *  ratings — the phone is a placeholder and the email sits on a domain
 *  we do not own, so neither is published as structured contact data. */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    description:
      "PeakGuard Roofing connects homeowners across the United States with experienced local roofing professionals for replacement, repair, installation, inspection, and storm damage restoration.",
  };
}

/** JSON-LD Service schema for a routed service page. No invented
 *  prices, areas, or credentials — areaServed is the whole United
 *  States, matching the referral model stated on the site. */
export function serviceJsonLd(service: {
  name: string;
  description: string;
  route: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${siteConfig.siteUrl}${service.route}`,
    serviceType: service.name,
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
  };
}

/** Truncate text at a word boundary so meta descriptions never end
 *  mid-word. Returns the text unchanged when it already fits. */
export function truncateDescription(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max)}…`;
}

/** JSON-LD BreadcrumbList for inner pages. */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}

/** JSON-LD FAQPage for FAQ content. */
export function faqJsonLd(
  faqs: { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
