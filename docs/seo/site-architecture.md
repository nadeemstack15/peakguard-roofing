# PeakGuard Roofing — Site Architecture

Date: 6 Dec 2026. Live: https://roofing-website-sooty.vercel.app (51 pages).
Companion docs: `keyword-to-url-mapping.md` (every keyword → URL),
`keyword-research.csv`, `location-roadmap.md` (where to expand next),
`content-calendar.md` (the /guides/ section, not built yet).

## Current URL inventory (51 pages, 50 in sitemap)

| Section | URLs | Count |
|---|---|---|
| Home | `/` | 1 |
| Services hub | `/services` | 1 |
| Service pages | `/services/roof-replacement`, `/services/roof-repair`, `/services/roof-installation`, `/services/roof-inspection`, `/services/storm-damage-roof-repair`, `/services/hail-damage-roof-repair`, `/services/metal-roofing` | 7 |
| Property type | `/residential-roofing`, `/commercial-roofing` | 2 |
| Service areas hub | `/service-areas` | 1 |
| State pages | `/service-areas/[state]/` — TX FL CA NY PA IL OH GA NC MI NJ VA WA AZ MA TN IN MD MO WI CO MN SC AL LA KY OR OK CT UT NV | 31 |
| Map | `/map/` | 1 |
| Conversion | `/get-a-free-estimate`, `/contact`, `/thank-you` (noindex, not in sitemap) | 3 |
| Info | `/about`, `/faq`, `/privacy-policy`, `/terms-and-conditions` | 4 |
| **Total pages** | | **51** (50 in sitemap — `/thank-you` excluded) |

## How the architecture maps to search intent

- **Transactional / hire intent** → service pages + `/get-a-free-estimate`.
  `free roofing estimate` → `/get-a-free-estimate` (exact-match conversion page).
  `roof replacement cost` → `/services/roof-replacement` (cost-factors FAQ added
  6 Dec 2026; a priced cost guide needs real cited sources — see content calendar).
- **Local intent** → state pages + `/map/`. Bare `roofing contractor` / `near me`
  queries are won by the local map pack; the national site's realistic vehicle
  is the 31 state pages, not the homepage alone.
- **Informational intent** → `/faq` today (13 questions: pricing, repair vs
  replace, lifespan, storm, insurance, materials, inspections). The full
  informational play needs the `/guides/` section — see content calendar.
  No informational article exists yet; do not claim otherwise.

## Service pages and their keyword homes

| Service page | Primary keyword | Notes |
|---|---|---|
| `/services/roof-replacement` | roof replacement, roof replacement cost | Cost-factors FAQ (AEO) added Dec 2026 |
| `/services/roof-repair` | roof repair, roof leak repair, emergency roof repair (interim) | Emergency is a planned route, not this page's job |
| `/services/roof-installation` | roof installation, new roof installation | |
| `/services/roof-inspection` | roof inspection, roof inspection cost | |
| `/services/storm-damage-roof-repair` | storm damage roofing, storm damage roof repair | |
| `/services/hail-damage-roof-repair` | hail damage roof repair, hail damage insurance claim | Claim-process FAQ (AEO) added Dec 2026 |
| `/services/metal-roofing` | metal roofing, metal roof vs shingles | |
| `/residential-roofing` | residential roofing | |
| `/commercial-roofing` | commercial roofing, flat roof repair (interim) | Flat-roof is a planned route |

Hub-only services (sections inside `/services`, NOT routes): wind damage,
asphalt shingle, emergency repair. Their keywords map to the closest routed
page for now (see `keyword-to-url-mapping.md` §A). They become routes only
when each has genuinely distinct content — never as thin copies.

## State pages — the pattern every new location page must follow

Each `/service-areas/[state]/` page has: unique keyword + varied intro,
3 local climate notes, metros, a skyline photo (Pexels, credited, captioned
honestly as a stock photo), local-notes cards, city chips, 4 service cards,
6 geographically-nearest states, CTA banner, BreadcrumbList JSON-LD.
Since 6 Dec 2026: one extra unique paragraph per state (`localNotes` in
`src/data/states.ts`) and word-boundary meta-description truncation.
Template boilerplate is shared; unique content must keep growing per page,
never shrink. No fake offices, addresses, or local phone numbers anywhere.

## What is NOT built (and why)

- **City pages** (`/locations/texas/dallas/` etc.): NOT built in this run.
  Rule: state page first, then a city page only when the city has distinct
  local content and the market is genuinely served. See `location-roadmap.md`.
- **`/guides/` (blog)**: NOT built. The content calendar proposes 12 articles;
  the section is built only when the user approves the first articles.
- **Wind / asphalt-shingle / emergency / flat-roof routes**: planned
  candidates, not built. Each needs distinct content, not a re-skinned copy.
- **Thousands of pages / programmatic city × service combos**: explicitly out.
  The user capped the site at 50 pages total (map is the one extra); the
  remaining 19 states are added slowly. Doorway pages are not a strategy.

## Technical shape (for future edits)

- Next.js 16.5 App Router, standard build (not static export).
- One H1 per page; H2/H3 hierarchy in the ServicePage template and page files.
- Metadata via `pageMetadata()` in `src/lib/seo.ts`; canonical + OG + Twitter
  from `siteConfig.siteUrl` (the live Vercel URL until a domain is bought).
- Sitemap + robots are generated (`src/app/sitemap.ts`, `src/app/robots.ts`)
  from `siteConfig` + `src/data/states.ts` — new state pages appear
  automatically. Do not hand-edit a static sitemap again.
- JSON-LD: Organization (layout), BreadcrumbList + FAQPage + Service
  (ServicePage template), FAQPage (`/faq`), BreadcrumbList (state pages).
  No LocalBusiness (no eligible location), no reviews, no ratings.
- `/thank-you` is `noindex` + robots-disallowed + excluded from the sitemap.
- Unknown state slugs and unknown routes return a real 404 with its own
  metadata (added Dec 2026).

## Rules that guard this architecture

1. No page without unique, useful content. No duplicate URLs.
2. No fake business information — no addresses, offices, reviews, ratings,
   certifications, or statistics anywhere on the site.
3. No prices without a real cited source (see content calendar research tasks).
4. Every new page must be linked from a hub (services, service-areas, or map)
   and must link back contextually — no orphans.
5. Every website change is recorded in `README.md`.
