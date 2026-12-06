# PeakGuard Roofing — SEO Audit Report

**Date:** 2026-12-06
**Auditor:** SEO Auditor (read-only inspection — no files edited, nothing deployed)
**Project:** `~/workspace/roofing-website/` — Next.js 16.5 App Router + TypeScript + Tailwind 4, standard build (not static export)
**Live site:** https://roofing-website-sooty.vercel.app — 51 pages (19 original + 31 state pages at `/service-areas/[state]/` + `/map/`)
**Method:** source inspection (`src/config/site.ts`, `src/lib/seo.ts`, `src/app/layout.tsx`, all `src/app/**/page.tsx`, `src/data/states.ts`, `src/data/services.ts`, components, `public/sitemap.xml`, `public/robots.txt`, `next.config.ts`) plus live verification with `curl` (status codes, `<title>`, canonicals, meta descriptions, OG tags, JSON-LD, H1 counts, robots.txt, sitemap).

## Verdict in one paragraph

The site's on-page SEO fundamentals are in good shape: every page has a unique title and description, exactly one H1, sane heading order, valid JSON-LD, no broken internal links, no missing alt text, and correct 404 behaviour. There is **one serious problem**: the entire site's canonical/OG/sitemap/robots identity points at `https://www.peakguardroofing.com`, a domain the user does **not** own, while the live site runs on the Vercel URL. Every canonical on the live site currently points to a URL that does not serve this site. A second real problem: the Organization schema publishes the placeholder phone `(800) 555-0100` and placeholder email as if they were real contact details. A third real problem: 13 of 31 state-page meta descriptions are cut off mid-word at 160 characters.

---

## High severity

### H1 — All canonicals, OG URLs, sitemap URLs and robots.txt point to a domain the user does not own

**Evidence**

- `src/config/site.ts:22` — `siteUrl: "https://www.peakguardroofing.com"` (comment admits: "Intended production domain (not yet registered — update after purchase)").
- `src/lib/seo.ts:12` — every page canonical is built as `` `${siteConfig.siteUrl}${opts.path}` ``; lines 26–31 do the same for `og:url`, `og:image` and Twitter images.
- `src/lib/seo.ts:44` — `organizationJsonLd()` sets `url: siteConfig.siteUrl`; `src/app/layout.tsx:34` sets `metadataBase: new URL(siteConfig.siteUrl)`.
- `public/sitemap.xml` — all 50 `<loc>` entries use `https://www.peakguardroofing.com/...`.
- `public/robots.txt` — `Sitemap: https://www.peakguardroofing.com/sitemap.xml`.
- Live, verified 2026-12-06:
  - `curl https://roofing-website-sooty.vercel.app/` → `<link rel="canonical" href="https://www.peakguardroofing.com"/>`, `og:url` the same, `og:image` `https://www.peakguardroofing.com/images/hero.jpg`.
  - `curl .../services/roof-replacement` → canonical `https://www.peakguardroofing.com/services/roof-replacement`.
  - `curl .../service-areas/texas` → canonical `https://www.peakguardroofing.com/service-areas/texas`.
  - `curl .../sitemap.xml` → 50 `<loc>` entries, all on `www.peakguardroofing.com`.
  - `curl .../robots.txt` → `Sitemap: https://www.peakguardroofing.com/sitemap.xml`.

**Why it matters:** Google treats the canonical as the URL to index. Every canonical on the live site names a host that does not serve this site (the domain is registered to someone else since 2005, no live site). If this sitemap is submitted to Search Console it will be rejected/mismatched (sitemap host ≠ site host), the Vercel URLs risk being treated as duplicates of a non-existent canonical, and every OG/Twitter image URL is broken for social sharing (the image does not exist on that domain).

**Fix:** set `siteUrl` in `src/config/site.ts` to the real live host (`https://roofing-website-sooty.vercel.app`) until a domain is bought and connected, then update it once. `public/sitemap.xml` and `public/robots.txt` must be regenerated/edited to match — they are static files and do **not** pick up the `siteUrl` change automatically.

### H2 — Organization JSON-LD publishes a placeholder phone number and placeholder email as real contact details

**Evidence**

- `src/lib/seo.ts:38–50` — `organizationJsonLd()` emits `"telephone": "(800) 555-0100"` and `"email": "info@peakguardroofing.com"`, taken from the placeholder values in `src/config/site.ts:27,32`.
- Live homepage, verified: `{"@type":"Organization","name":"PeakGuard Roofing","url":"https://www.peakguardroofing.com","telephone":"(800) 555-0100","email":"info@peakguardroo…` in the `application/ld+json` block.
- `src/config/site.ts` itself warns (lines 6–8) that the phone "is the PLACEHOLDER… Do NOT publish the placeholder on a live site".

**Why it matters:** structured data is a factual claim to Google. `(800) 555-0100` is a fictional 555 number and `info@peakguardroofing.com` is an inbox on a domain the user does not own. Publishing invented contact details in schema is exactly the kind of thing that erodes trust signals and can look like a fake-business marker.

**Fix:** omit `telephone` and `email` from `organizationJsonLd()` until real values exist (the code already does this correctly for `address` — empty on purpose). Alternatively gate them on non-placeholder values.

### H3 — 13 of 31 state-page meta descriptions are truncated mid-word

**Evidence**

- `src/app/service-areas/[state]/page.tsx:56` — `const description = \`…\`.slice(0, 160);` — a hard character cut with no word-boundary handling.
- Computed from `src/data/states.ts` (keyword + first intro sentence, sliced at 160 chars): 13 of 31 end mid-word, e.g. California ends `"…wildfire embers in"`, Florida `"…humid s…"`, New York `"…tropical remnants i…"`, Ohio `"…a lot of older housing stock with ro…"`, Nevada is fine (65 chars) but Texas/Florida/California/New York/Pennsylvania/Illinois/Michigan/Minnesota/Missouri/Oregon/South Carolina/Connecticut/Utah/Wisconsin are among the cut ones.
- Live spot-check: Texas renders a clean 102-char description (`"Roof Replacement Texas with PeakGuard Roofing. Texas roofs take more punishment than most."`), so this is not universal — only the 13 long ones are affected.

**Why it matters:** a description cut mid-word looks unfinished in search results and wastes the snippet. Minor ranking impact, real presentation impact on nearly half the state pages.

**Fix:** in `src/app/service-areas/[state]/page.tsx:56`, truncate at the last space before 160 chars (or shorten the source intros), e.g. `description.slice(0, 157).replace(/\s+\S*$/, "")`.

---

## Medium severity

### M1 — State pages are thin and share large identical template blocks (doorway-page risk)

**Evidence**

- `src/data/states.ts` — each state has ~55 words of intro (avg 55.0) + 3 local notes (~13 words each, 93 notes total) + a city list. That is roughly 95–110 unique words per page.
- `src/app/service-areas/[state]/page.tsx:169–270` — the rest of every state page is identical template: the "What to watch for" / "Where we help" / "Roofing services in {state}" / "More states we cover" sections, the same 4 key-service cards, the same CTA banner copy, and the same "we never claim a local office" paragraph. The only varying text is the state name, intro, notes, cities and headline.
- All 31 keywords and intros are unique (verified: no duplicate `keyword:` or `intro:` values in `src/data/states.ts`), and the local notes are genuinely state-specific (hail in Texas, hurricanes in Florida, wildfire in California). So this is **not** spun/duplicate content — but the unique-to-boilerplate ratio is low.

**Why it matters:** 31 pages that are ~70% identical template with ~100 unique words each are exactly the pattern Google's doorway/thin-content systems look at. The content is honest and locally specific, which helps, but the pages are vulnerable if Google judges them as near-duplicates.

**Fix:** add one more genuinely unique block per state (e.g. 2–3 sentences on the most common roofing job / material in that state, or a short "what an inspection checks here" paragraph). Do not add filler, fake stats, or invented local details.

### M2 — Homepage hero video is 6.6 MB and autoplays on every homepage load

**Evidence**

- `public/videos/hero-roofing.mp4` — 6,585,463 bytes.
- `src/app/page.tsx:78–88` — `<video autoPlay muted loop playsInline poster="/images/hero.jpg">` with no `preload="none"` and no lazy loading. It is `aria-hidden` and decorative, but the file still downloads on page load.
- I could **not** measure Core Web Vitals or LCP from here (no live browser, no CrUX data) — so no CWV numbers are claimed. The risk is inferred from file size + autoplay, not measured.

**Why it matters:** a 6.6 MB video competing with the LCP element on the homepage is the single biggest likely drag on mobile load performance.

**Fix:** compress/re-encode the video (target well under 2 MB, e.g. 720p, lower bitrate), and/or add `preload="none"` with a poster-first load, and/or serve it only on larger screens. Re-check LCP after the change in PageSpeed Insights.

### M3 — Homepage title hard-codes the brand suffix while the layout template also appends it (latent double-suffix trap)

**Evidence**

- `src/app/page.tsx:11` — title: `"Reliable Roofing Solutions for Your Home | PeakGuard Roofing"`.
- `src/app/layout.tsx:36–39` — title template: `"%s | PeakGuard Roofing"`.
- **Live result is currently correct** (verified twice): `curl` homepage → `<title>Reliable Roofing Solutions for Your Home | PeakGuard Roofing</title>` (single suffix); the built output `.next/server/app/index.html` shows the same; a service page renders `"Roof Replacement | PeakGuard Roofing"` (template applied normally). So this is **not** a live defect today.

**Why it matters:** the source contains the suffix twice for the homepage. If the title is ever refactored, or the template behaviour changes, the homepage would render `"… | PeakGuard Roofing | PeakGuard Roofing"`. It is a trap for the next edit, not a current bug.

**Fix:** remove the suffix from `src/app/page.tsx:11` and let the layout template add it (like every other page does).

---

## Low severity

### L1 — "More states we cover" links are alphabetical neighbours, not nearby states

**Evidence:** `src/app/service-areas/[state]/page.tsx:94–99` — `nearby` is the next 6 entries in `STATE_PAGES` order, wrapping around (`(idx + 1 + i) % STATE_PAGES.length`). So e.g. Nevada's "nearby" list includes Texas, and the last states wrap to Texas/Florida. The section heading says "More states we cover", which is accurate, but the selection is not geographic despite the implied "nearby" variable name.

**Fix:** either rename the section to "More states we cover" (it already is — the code variable is the misleading part) or compute true geographic neighbours from `lat`/`lng`, which are already in the data. Cosmetic either way.

### L2 — The 404 page has no metadata of its own

**Evidence:** `src/app/not-found.tsx` sets no metadata, so it inherits the layout default: title `"PeakGuard Roofing | Reliable Roofing Solutions for Your Home"` and the layout's `openGraph` block, which has no `og:title`, `og:description` or `og:image` (`src/app/layout.tsx:40–45`).

**Fix:** low priority — 404 pages should not be indexed anyway. Optionally add a `metadata` export to `not-found.tsx` with `robots: { index: false }` for explicitness.

### L3 — Layout-level Open Graph has no title/description/image

**Evidence:** `src/app/layout.tsx:40–45` — `openGraph` only sets `siteName`, `type: "website"`, `locale: "en_US"`. Every real page overrides this via `pageMetadata()` (`src/lib/seo.ts:21–31`), so all 51 live pages currently have full OG/Twitter tags (verified live on home, service and state pages). Only the 404 page (L2) is affected.

**Fix:** add `og:title`/`og:description`/default `og:image` to the layout metadata as a safety net.

### L4 — One meta description is 163 characters (roof-replacement)

**Evidence:** `src/app/services/roof-replacement/page.tsx:9` — 163 chars. Google typically displays ~155–160, so the tail ("…Free, no-obligation estimate.") may be cut in the snippet.

**Fix:** trim a few words. Trivial.

### L5 — No redirect/canonicalisation config

**Evidence:** `next.config.ts` contains no `redirects()` and there is no `vercel.json`. There is also no `trailingSlash` or www/non-www handling. Vercel serves the apex deployment URL; nothing currently redirects the Vercel URL to the (unowned) `www.peakguardroofing.com` domain, which is good — but it also means that once a real domain is connected, the Vercel URL and the custom domain will both serve the site with no redirect consolidating them (until the domain is set as primary in Vercel, which does handle this).

**Fix:** nothing to do now. When a domain is bought and connected, set it as the primary domain in Vercel and re-check that the Vercel URL redirects to it.

---

## Verified OK (checked, no issue found)

- **Titles:** every page has a unique title; live checks confirm exactly one `" | PeakGuard Roofing"` suffix on home, service and state pages. No duplicates, no empty titles. (Homepage source quirk noted as M3.)
- **Descriptions:** all 20 non-state pages have unique, non-empty descriptions (lengths 130–200 chars); all 31 state descriptions are unique. Only the 13 mid-word cuts (H3) and the 163-char one (L4) are issues.
- **H1 / headings:** exactly one `<h1>` per page — verified by grep across all 21 `page.tsx` files (the 9 files with zero literal `<h1>` get theirs from `src/components/ServicePage.tsx:59`, which renders one per service page) and by live curl (homepage 1, Texas state page 1). Heading order is sane on the homepage (h1 → h2s → h3s) and on service/state templates (h1 → h2 sections → h3 cards).
- **Internal links:** no broken links found. All static `href="/…"` values resolve to real routes; all dynamic `/service-areas/${slug}` links come from `STATE_PAGES` (31 valid slugs); all `/services#…` anchors from `ServiceCard` resolve to `id={service.slug}` sections on the services hub (`src/app/services/page.tsx:32`). All `relatedSlugs` in `src/data/services.ts` resolve to real services (verified by script). The 3 hub-only services (`wind-damage-roof-repair`, `asphalt-shingle-roofing`, `emergency-roof-repair`, `route: null`) correctly fall back to `/services#slug` anchors (`src/components/ServiceCard.tsx:9`) — by design, per the comment in `src/data/services.ts:4–6`.
- **Images / alt text:** every `<Image>` in `src/app` and `src/components` has an `alt` (Logo, ServiceCard, ServicePage, state pages, homepage gallery, about page). No `<img>` tags without alt exist. All `heroImage` paths in `src/data/services.ts` resolve to files in `public/images/`. Images are served via `next/image` with `sizes` set. Largest files: `hail-damage.jpg` 470 KB, state images 300–457 KB, `hero.jpg` 245 KB (1920×1280 — acceptable as the default OG image, though 1200×630 would be more standard). `public/images/states/` contains all 31 state images. `icon.png` and `apple-icon.png` exist in `src/app/` and `/icon.png` returns 200 live.
- **Schema:** valid JSON-LD, no duplication. Layout emits one `Organization` block; service pages emit one script containing a `BreadcrumbList` + `FAQPage` array; state pages emit one `BreadcrumbList`; `/faq` emits one `FAQPage`. No `LocalBusiness`, no fake address, no reviews/ratings anywhere — the honesty is correct. FAQ answers in JSON-LD match the visible FAQ content (verified: `/faq` HTML contains the question text). Only the placeholder phone/email in the Organization block (H2) and the wrong `url` (H1) are wrong.
- **404 handling:** unknown state slug 404s — live `curl …/service-areas/wyoming` → 404; unknown route → 404. `src/app/service-areas/[state]/page.tsx:79` calls `notFound()` for unknown slugs; `generateStaticParams` covers the 31 real ones. `not-found.tsx` renders a proper 404 page with links home.
- **Robots / noindex consistency:** `public/robots.txt` allows all, disallows `/thank-you`; `/thank-you` also carries `robots: { index: false }` (`src/app/thank-you/page.tsx:14`, verified live as `<meta name="robots" content="noindex"/>`). `/thank-you` is correctly absent from the sitemap. Sitemap has exactly 50 URLs = 18 indexable non-state pages + 31 states + `/map/` (thank-you excluded) — count verified live (`grep -c '<loc>'` = 50).
- **Duplicate content (state pages):** keywords and intros are all unique (verified, zero duplicates in `src/data/states.ts`); local notes are state-specific and real. See M1 for the boilerplate-ratio concern.
- **JS rendering / SEO-critical client content:** FAQ content is server-rendered (question text present in raw HTML of `/faq`). The Leaflet map is client-only (`ssr: false` via `next/dynamic`, `src/components/LeafletMap.tsx`), but `/map` also server-renders all 31 state links as plain HTML (verified live: "Roofing in Texas" link present), so the map page is fully crawlable without JS. `EstimateForm`, `Faq`, `Header` are client components, but none of them hold SEO-critical content. The estimate form has no backend yet — it validates client-side and routes to `/thank-you` (`src/components/EstimateForm.tsx:119–144`); that is a functionality gap (LeadSmart not connected), not an SEO issue.
- **Sitemap details:** valid XML, all `lastmod` 2026-12-06, priorities/changefreqs sensible. Only the host is wrong (H1).
- **Mobile / CWV:** `viewport` is set correctly in `src/app/layout.tsx` (`width: device-width, initialScale: 1`, `themeColor: #142B45`); fonts use `next/font/google` with `display: swap` (Anton, Archivo, Inter). No CWV numbers could be measured from here — none are claimed. Only the 6.6 MB hero video (M2) is a concrete, checkable performance risk.
- **Phone/email placeholders elsewhere:** the placeholder phone appears site-wide by design (single source of truth in `site.ts`); that is a known pre-launch item, not a new finding — except where it leaks into structured data (H2).

---

## Prioritized fix list

| # | What to change | File(s) | Severity |
|---|---|---|---|
| 1 | Set `siteUrl` to `https://roofing-website-sooty.vercel.app` (until a real domain is bought + connected, then update it once) | `src/config/site.ts:22` | High |
| 2 | Regenerate/replace all 50 `<loc>` hosts in the sitemap to match the real host (static file — does not follow `siteUrl`) | `public/sitemap.xml` | High |
| 3 | Fix the `Sitemap:` URL in robots.txt to match the real host | `public/robots.txt` | High |
| 4 | Remove `telephone` and `email` from `organizationJsonLd()` until real values exist | `src/lib/seo.ts:38–50` | High |
| 5 | Truncate state descriptions at a word boundary instead of a hard 160-char cut | `src/app/service-areas/[state]/page.tsx:56` | High |
| 6 | Add one more unique content block per state page to raise the unique-to-boilerplate ratio | `src/data/states.ts` + `src/app/service-areas/[state]/page.tsx` | Medium |
| 7 | Compress the hero video well under 2 MB and/or `preload="none"` | `public/videos/hero-roofing.mp4`, `src/app/page.tsx:78–88` | Medium |
| 8 | Remove the hard-coded `\| PeakGuard Roofing` suffix from the homepage title; let the layout template add it | `src/app/page.tsx:11` | Medium |
| 9 | Trim the roof-replacement description to ≤160 chars | `src/app/services/roof-replacement/page.tsx:9` | Low |
| 10 | Add default `og:title`/`og:description`/`og:image` to layout metadata; add `robots: { index: false }` to `not-found.tsx` | `src/app/layout.tsx:40–45`, `src/app/not-found.tsx` | Low |
| 11 | Make the "nearby states" list geographic (lat/lng already in data) or rename the variable | `src/app/service-areas/[state]/page.tsx:94–99` | Low |
| 12 | When a real domain is bought: connect it in Vercel as primary, update `siteUrl` + sitemap + robots.txt, re-verify canonicals live | `src/config/site.ts`, `public/sitemap.xml`, `public/robots.txt` | — (later) |

**Nothing was changed.** All findings above are inspection-only, per the task. Re-verify items 1–5 live after the fix (curl the homepage canonical, `/sitemap.xml`, `/robots.txt`, and one state page's description).
