# PeakGuard Roofing — Technical SEO Implementation Report

Date: 6 Dec 2026. Deployment: https://roofing-website-cp0sgh9d6-nadeemstack15.vercel.app
(production alias https://roofing-website-sooty.vercel.app).
Full audit: `seo-audit-report.md`. All fixes below were verified locally
(`npm run build` exit 0 + local prod server) and live (curl, see § Verification).

## 1. Canonical / sitemap / robots host — FIXED (was High)

**Problem:** every canonical, OG URL, sitemap `<loc>`, and the robots.txt
`Sitemap:` line pointed at `https://www.peakguardroofing.com` — a domain
the user does not own. Google would have tried to index a host that does
not serve this site, and the sitemap host would not match the site host.

**Changes:**
- `src/config/site.ts` — `siteUrl` is now
  `https://roofing-website-sooty.vercel.app`, with a comment explaining it
  must never point at peakguardroofing.com. Canonicals, OG/Twitter tags,
  `metadataBase`, and Organization JSON-LD all follow this one value.
- `src/app/sitemap.ts` (NEW) + `src/app/robots.ts` (NEW) — both generated
  from `siteConfig`, so they can never drift from the live host again.
  The sitemap reads `src/data/states.ts`, so a future state page appears
  automatically. `lastModified` is a fixed date string (2026-12-06) so the
  sitemap prerenders as static content at build time.
- `public/sitemap.xml` + `public/robots.txt` (DELETED) — the static files
  that carried the wrong host. The build route table confirms `/sitemap.xml`
  and `/robots.txt` now render as static generated routes.

## 2. Organization JSON-LD — FIXED (was High)

**Problem:** the schema published the placeholder phone `(800) 555-0100`
and `info@peakguardroofing.com` as real contact details.

**Change:** `src/lib/seo.ts` `organizationJsonLd()` — `telephone` and
`email` removed. Organization now emits only name, url, description.
Nothing invented replaces them; contact details return to schema only
when a real number/email exists.

## 3. State-page meta descriptions cut mid-word — FIXED (was High)

**Problem:** 13 of 31 state descriptions were sliced at exactly 160 chars,
ending mid-word (California ended "…wildfire embers in").

**Changes:**
- `src/lib/seo.ts` — new `truncateDescription(text, max = 155)` helper,
  cuts at a word boundary and appends `…`.
- `src/app/service-areas/[state]/page.tsx` — `generateMetadata` uses it.
  Live check: California now ends "…and wildfire…".

## 4. Service JSON-LD — ADDED

**Change:** `src/lib/seo.ts` — new `serviceJsonLd()` helper (Service type:
name, description, url, serviceType, provider Organization, areaServed =
United States — matching the referral model, no invented prices/areas).
`src/components/ServicePage.tsx` emits it alongside BreadcrumbList +
FAQPage, so all 7 service pages carry it from one place. Validated live
(see § Verification).

## 5. State pages: unique content + nearby states — IMPROVED (was Medium)

**Problem:** ~95–110 unique words per state page vs. a large shared
template; "nearby states" were alphabetical (Nevada linked Texas).

**Changes** (`src/data/states.ts`, `src/app/service-areas/[state]/page.tsx`):
- New required field `localDetail` — one 2–4 sentence paragraph per state
  (31/31), grounded only in that state's existing data + plain general
  roofing knowledge. No invented numbers, prices, dates, statistics,
  offices, or reviews. Rendered as its own section ("Roofing in {State}:
  what makes it different").
- Nearby states now use haversine distance over the lat/lng already in
  the data (6 geographically nearest, excluding self). Live check: Texas
  → Oklahoma, Louisiana, Missouri, Alabama, Tennessee, Colorado.
- Unique-to-boilerplate ratio is better but the pages are still
  template-heavy — honest status, not a claim of "fixed". Further
  enrichment belongs in the content calendar, not in bulk generation.

## 6. Hero video performance — IMPROVED (was Medium)

**Problem:** 6.6 MB autoplay video, no `preload` attribute.

**Changes:**
- `public/videos/hero-roofing.mp4` re-encoded (H.264, CRF 31, 1280×720,
  same 20 s, `faststart`): **6.6 MB → 2.3 MB (−65%)**. A frame at 8 s was
  visually inspected — clean, no blocking. Original kept at
  `/tmp/hero-roofing-original.mp4` (also recoverable from the repo history).
- `src/app/page.tsx` — `preload="none"` on the video tag (poster image
  covers first paint).
- No Core Web Vitals numbers are claimed: field data needs real traffic
  (see `gsc-monitoring-plan.md`).

## 7. 404 page metadata — FIXED (was Low)

**Change:** `src/app/not-found.tsx` — exports its own metadata (title
"Page Not Found" → renders "Page Not Found | PeakGuard Roofing" via the
layout template; description; `robots: { index: false }`). Live check:
unknown URL returns 404 with that title. (Next.js docs confirm
`not-found` supports a metadata export.)

## 8. Roof-replacement meta description — FIXED (was Low)

**Change:** `src/app/services/roof-replacement/page.tsx` — description
trimmed 163 → ~140 chars so the tail is not cut in snippets.

## 9. AEO content — ADDED (2 FAQs)

**Changes** (`src/data/services.ts`, rendered visibly + in FAQPage JSON-LD):
- Roof replacement: "What affects the cost of a roof replacement?" —
  factors only, no invented prices.
- Hail damage: "How does a hail damage insurance claim work?" — steps +
  the honest caveat that the insurer decides the claim.
- Total FAQ count in `services.ts`: 50 → 52 questions.

## 10. Homepage title — DELIBERATELY NOT CHANGED

The audit suggested dropping the hard-coded "| PeakGuard Roofing" suffix
from the homepage title. That recommendation was **rejected**: the root
layout's title template does NOT apply to the `/` route itself (verified
earlier — a bare homepage title renders with NO brand suffix). The
explicit suffix is correct and required. A code comment now documents
this in `src/app/page.tsx` so the next edit does not "fix" it into a bug.

## 11. Not changed (audit items left as plan items, not code)

- **No redirect/canonicalisation config** (`next.config.ts` has no
  `redirects()`): nothing is broken now; a www→apex / old-domain
  consolidation step belongs in the domain-connection step (see README
  pending items), not in this deploy.
- **No cost tables / calculators**: need real cited 2026 sources; the
  content calendar's first article is a research task, not a writing task.
- **No `/guides/` section, no new routes, no city pages**: roadmap and
  calendar only, per the user's page cap and approval gates.
- **No LocalBusiness schema**: no eligible location exists. Correctly absent.

## Verification (all passed)

- `npm run build` exit 0; route table shows `/sitemap.xml` + `/robots.txt`
  as static generated routes; 31 state paths prerendered.
- Local prod server (port 3107): canonical + OG on the Vercel host;
  robots.txt + sitemap (50 URLs, 0 peakguardroofing references);
  California description word-boundary; Service JSON-LD present;
  hail FAQ present; 404 title + status; Texas nearby states correct.
- Live (production alias, after deploy): same checks repeated — home
  title single suffix, canonical Vercel host, robots/sitemap correct,
  7 URLs 200, video served at 2,314,292 bytes, 404 correct.
- Schema validation (live HTML, parsed with Python `json.loads`):
  `/` → Organization; `/services/roof-replacement` → Organization,
  BreadcrumbList, FAQPage, Service; `/service-areas/texas` → Organization,
  BreadcrumbList; `/faq` → Organization, FAQPage. All valid JSON, no
  telephone/email in Organization.

## Files changed in this deploy (GitHub nadeemstack15/peakguard-roofing)

Modified: `src/config/site.ts`, `src/lib/seo.ts`,
`src/components/ServicePage.tsx`,
`src/app/services/roof-replacement/page.tsx`, `src/app/page.tsx`,
`src/app/not-found.tsx`, `src/data/services.ts`, `src/data/states.ts`,
`src/app/service-areas/[state]/page.tsx`,
`public/videos/hero-roofing.mp4`, `README.md`.
Added: `src/app/sitemap.ts`, `src/app/robots.ts`,
`docs/seo/*.md` (12 deliverables), `push-seo-peakguard.py` (deploy tooling).
Deleted: `public/sitemap.xml`, `public/robots.txt`.
Push script: `~/workspace/push-seo-peakguard.py` (Contents API pattern).
Deploy: `npx vercel --prod --yes` as nadeemstack15-5413 →
`roofing-website-cp0sgh9d6-nadeemstack15.vercel.app`.

## Remaining known issues (honest list)

1. State pages are still template-heavy — further unique content per page
   is a content task, not a code task.
2. No CWV field data, no GSC/GA4/GTM — the user must create them
   (see `gsc-monitoring-plan.md`).
3. No priced cost content — needs cited sources first (content calendar #1).
4. The 50-page cap is already exceeded (51 pages). Adding the remaining 19
   states takes the site to ~70 — needs a user decision (see
   `location-roadmap.md` Phase 0).
5. `siteConfig.siteUrl` must be updated the day a custom domain is bought
   and connected — everything (canonicals, sitemap, robots, JSON-LD)
   follows it automatically.
