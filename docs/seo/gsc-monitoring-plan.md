# PeakGuard Roofing — GSC / GA4 / GTM Monitoring Plan

Date: 6 Dec 2026. Status: **NOTHING IS SET UP YET.** There is no Google
Search Console property, no GA4, no GTM, no Bing Webmaster Tools for
PeakGuard. This plan lists exactly what to create, in what order, and what
to watch weekly. All account creation is the user's dashboard work — short
numbered steps are given below; do not attempt to create these accounts
from here.

## Prerequisite (blocks everything else): a real domain

GSC works best as a **Domain property** (covers all subdomains), which
needs DNS verification. The site currently lives on
`roofing-website-sooty.vercel.app` and the intended domain
(peakguardroofing.com) is NOT owned — PeakGuard.com is registered since
2005, PeakGuardRoofing.com is also taken. Until the user buys a domain
(PeakGuardRoofingUSA.com / GetPeakGuard.com / PeakGuardUSA.com were
available at the 6 Dec check — re-check before buying), use a **URL-prefix
property** for the Vercel URL instead. It works fine; switch to a Domain
property when the custom domain is connected.

## Setup steps (user's dashboard work)

### 1. Google Search Console (do first)
1. Go to search.google.com/search-console → Add property → URL prefix →
   `https://roofing-website-sooty.vercel.app`.
2. Verify ownership (HTML file upload or DNS — Vercel dashboard can add
   the DNS TXT record if the domain is connected; for the vercel.app URL,
   use the HTML-tag method via the site's layout if needed — ask for help
   rather than guessing).
3. Sitemaps → submit `https://roofing-website-sooty.vercel.app/sitemap.xml`.
4. Request indexing for `/`, `/services`, `/get-a-free-estimate`, and 2–3
   state pages (e.g. Texas, Florida) — then wait; indexing is Google's call.

### 2. Google Analytics 4
1. analytics.google.com → create a GA4 property for PeakGuard Roofing.
2. Copy the measurement ID (`G-XXXXXXXXXX`) and give it to the agent (or
   paste it into `src/config/site.ts` → `ga4MeasurementId`).
3. The site emits the GA4 snippet automatically once the ID is set; deploy
   and confirm a real-time visit registers.

### 3. Google Tag Manager (optional but recommended)
1. tagmanager.google.com → create a container, copy the ID
   (`GTM-XXXXXXX`).
2. Set it in `src/config/site.ts` → `gtmId`. GTM then owns the event tags
   (see `leadsmart-tracking-plan.md` for the event model).

### 4. Bing Webmaster Tools
1. bing.com/webmasters → add the same URL → verify (it can import the GSC
   verification) → submit the sitemap. Low effort, extra coverage.

## What to monitor (weekly, once GSC has data — allow 2–3 days lag)

| Metric | Where | Healthy direction | Honest caveat |
|---|---|---|---|
| Impressions | GSC Performance | Rising as pages get indexed | New site: expect near-zero for weeks |
| Clicks | GSC Performance | Rising slowly | Never promise clicks or calls |
| Average CTR | GSC Performance | 1–3% is normal for a new site | Low CTR on page-1 queries = title/meta to fix |
| Average position | GSC Performance | Improving for target queries | Position 50+ means "not really ranking yet" |
| Indexed pages | GSC Indexing → Pages | Growing toward 50 | New pages can take days–weeks |
| Queries | GSC Performance | Brand + service + state terms appearing | Watch for junk/irrelevant queries |
| Core Web Vitals | GSC Experience | All URLs "Good" | Field data needs real traffic first |
| Leads | GA4 + LeadSmart | Forms + calls tracked | A click is not a lead; a lead is not a job |

## Monthly checks (agent's work, on request)

- New queries in GSC → do any deserve a new FAQ, a guides article, or a
  state page? (Feed the content calendar, don't auto-publish.)
- Pages with impressions but 0 clicks → title/meta review (the exact fix
  done on 6 Dec for doubled titles is the template for this).
- Pages with clicks but no leads → conversion review (CTA, form, phone).
- Sitemap vs indexed count → if indexed stalls below the sitemap count,
  check for crawl errors, not for more pages.
- AI-platform referrals in GA4 (ChatGPT/Gemini/Perplexity as sources) —
  the honest GEO metric; report only what GA4 shows.

## What NOT to do

- Do not restart "Validate Fix" on redirect issues that are intentional.
- Do not request indexing for every URL daily — a few key pages, then wait.
- Do not buy traffic, rank trackers, or "SEO packages" that promise
  positions. The monitoring above is free and sufficient.
- Do not add the GSC verification code to the site without telling the
  agent which method was used (it affects the deploy).

## Open items for the user

- [ ] Buy + connect a domain (then GSC Domain property + sitemap re-submit)
- [ ] Create the GSC URL-prefix property for the Vercel URL (steps above)
- [ ] Create GA4, share the measurement ID
- [ ] Create GTM (optional), share the container ID
- [ ] Add Bing Webmaster Tools
- [ ] First GSC review 1 week after setup (agent's job, on request)
