# PeakGuard Roofing — Keyword-to-URL Mapping

- **Site:** https://roofing-website-sooty.vercel.app (Next.js, nationwide USA lead-gen)
- **Researched:** 2026-12-06
- **Method:** SERP inspection via `browser.search` — what actually ranks on page 1, content type, and who ranks (national brands vs local contractors vs directories). **No paid SEO tool login exists, so search volume, keyword difficulty, and CPC are all recorded as "not verified" in the CSV.** No numbers were invented.
- **SERP checks run:** 13 grouped searches (see log at the bottom). Every head term was SERP-checked; long-tail variants grouped under a head-term search are marked "grouped" in the CSV notes.
- **Companion file:** `keyword-research.csv` (33 keywords, same mappings)

## How to read this

- **Mapped URL** = the best existing page today. Where the fit is only interim, the rationale says so.
- **Planned route candidate** = a keyword that deserves its own route one day, but has NO route today. Mapped to the closest existing page only. **Do NOT build these in this run.**
- **Content-calendar candidate** = a keyword that needs a guide/article (the site has no blog/guides section yet). Mapped to the closest existing page only. **Do NOT build these in this run.**
- **On-page addition** = the keyword has a good home already; the page just needs a new section (e.g. a cost table) to compete. No new URL needed.

---

## 1. Primary cluster

| Keyword | Intent | Mapped URL | Rationale |
|---|---|---|---|
| roofing contractor | Transactional | `/` | Brand/homepage term. Bare national term is unwinnable organically (local map pack dominates) — the homepage carries the brand term while the 31 state pages carry the local variants. |
| roofing company | Transactional | `/` | Same as above; homepage + state pages. |
| roofing services | Transactional | `/services` | The services hub is the correct national landing page for the generic plural term. |
| residential roofing | Transactional | `/residential` | Dedicated page matches the intent exactly — homeowner audience, residential services and CTAs. |
| commercial roofing | Transactional | `/commercial` | Dedicated page matches the intent exactly — business/property-manager audience, flat/low-slope overlap. |

**SERP pattern:** bare "roofing contractor/company" searches return a local map pack plus local contractors (Double J, Linear, Pond Roofing, EM Johnson). No national aggregator wins. The realistic play for PeakGuard is state pages (`/service-areas/[state]/`), not the bare term.

## 2. Service cluster

| Keyword | Intent | Mapped URL | Rationale |
|---|---|---|---|
| roof repair | Transactional | `/services/roof-repair` | Exact-match service page. Urgent/local intent — pair with state pages. |
| roof replacement | Transactional | `/services/roof-replacement` | Exact-match service page. Page 1 is cost guides + local service pages, so this page also needs cost/process content. |
| roof installation | Transactional | `/services/roof-installation` | Exact-match service page. Keep distinct from replacement (new build vs re-roof) — the intents overlap heavily on the SERP. |
| roof inspection | Transactional | `/services/roof-inspection` | Exact-match service page. Inspection is often free and works as lead-gen — strong CTA fit. |
| storm damage roofing | Transactional | `/services/storm-damage-roof-repair` | Exact-match service page; the insurance angle is the differentiator on this SERP. |
| hail damage roof repair | Transactional | `/services/hail-damage-roof-repair` | Exact-match service page. Page 1 rewards claim-process detail (state insurance-department guidance, claim steps), not just repair copy. |
| wind damage roof repair | Transactional | `/services/storm-damage-roof-repair` | **Planned route candidate.** No dedicated route; storm-damage page is the closest home. Local wind-damage pages dominate the SERP. |
| metal roofing | Transactional | `/services/metal-roofing` | Exact-match service page. Comparison content (metal vs shingles) ranks alongside service pages, so add a comparison section. |
| asphalt shingle roofing | Transactional | `/services/roof-installation` | **Planned route candidate.** No dedicated route; shingle content on the SERP lives inside cost/comparison guides, so the installation page is the closest home. |
| emergency roof repair | Transactional | `/services/roof-repair` | **Planned route candidate.** No dedicated route; the SERP is almost entirely local map pack. State pages + an emergency section on the repair page are the interim play. |

## 3. Commercial-intent cluster

| Keyword | Intent | Mapped URL | Rationale |
|---|---|---|---|
| roof replacement cost | Commercial | `/services/roof-replacement` | **On-page addition.** No separate cost page; the replacement page needs a real cost section with tables (by material/size) to compete with the cost-guide SERP. |
| free roofing estimate | Transactional | `/get-a-free-estimate` | Exact-match conversion page. Highest conversion intent on the site — every local roofer uses "free estimate" as its CTA, and this is PeakGuard's version of it. |
| roofing contractor near me | Transactional | `/service-areas` | Pure local map-pack query; no national page can win the bare term. `/service-areas` + the 31 state pages are the vehicle. |
| best roofing company | Commercial | `/` | **Weak fit.** "Best" is review-led on the SERP. Homepage + `/about` is the best available home, but this cannot compete until the site has real reviews/testimonials content. |
| affordable roof repair | Commercial | `/services/roof-repair` | **On-page addition.** Local pages win by publishing honest price ranges ($350–$2,000 in the SERP sample); the repair page should do the same. |

## 4. Informational cluster

| Keyword | Intent | Mapped URL | Rationale |
|---|---|---|---|
| how long does a roof last | Informational | `/faq` | **Content-calendar candidate.** No blog/guides section; `/faq` is interim only. Needs a lifespan-by-material guide. |
| when should I replace my roof | Informational | `/faq` | **Content-calendar candidate.** Angi/insurer/local-guide SERP; `/faq` is interim only. |
| best roofing materials | Informational | `/faq` | **Content-calendar candidate.** Comparison-guide SERP; `/faq` is interim only. Needs a materials comparison guide. |
| roof repair vs replacement | Informational | `/faq` | **Content-calendar candidate.** Decision-guide SERP (local roofers + Owens Corning); `/faq` interim, cross-linked to the repair and replacement pages. |
| signs of roof damage | Informational | `/services/roof-inspection` | Closest existing home (inspection page), but a dedicated signs guide would be stronger. **Content-calendar candidate** — a signs guide feeding the inspection CTA. |

## 5. Also cluster

| Keyword | Intent | Mapped URL | Rationale |
|---|---|---|---|
| roof replacement cost 2026 | Commercial | `/services/roof-replacement` | **On-page addition.** 2026-dated guides dominate; freshness matters — add a dated 2026 cost section. |
| how much does a new roof cost | Commercial | `/services/roof-replacement` | Same cost-guide SERP as "roof replacement cost"; same cost section serves it. |
| roof leak repair | Transactional | `/services/roof-repair` | Exact-fit service page + state pages; a leak-repair section with a price range helps against the local leak-specialist SERP. |
| roof inspection cost | Commercial | `/services/roof-inspection` | **On-page addition.** SERP quotes ~$150–$400 per inspection, often free with repair — add a cost section. |
| hail damage roof insurance claim | Commercial | `/services/hail-damage-roof-repair` | **On-page addition.** Claim-process guides win this SERP — add a step-by-step claims section to the hail page. |
| metal roof vs shingles | Informational | `/services/metal-roofing` | **On-page addition.** Comparison guides dominate (NerdWallet, Bob Vila, METALCON) — add a metal-vs-shingles section to the metal page. |
| flat roof repair | Transactional | `/commercial` | **Planned route candidate.** No dedicated route; `/commercial` is interim (flat roofs skew commercial). Local flat-roof guides + commercial roofers own the SERP. |
| roof maintenance checklist | Informational | `/services/roof-inspection` | **Content-calendar candidate** (also an on-page option). Checklist guides from local roofers + Angi own the SERP; a seasonal checklist section on the inspection page is the interim play. |

---

## Keywords with NO good existing URL — do NOT build in this run

### A. Planned route candidates (deserve their own route one day)

| Keyword | Interim home | Why it needs its own route |
|---|---|---|
| wind damage roof repair | `/services/storm-damage-roof-repair` | Wind is a distinct damage type with its own SERP (local wind-damage pages); folding it into storm damage buries it. |
| asphalt shingle roofing | `/services/roof-installation` | Shingles are the default US roofing material (~80% of homes) and the highest-volume material query; deserves a material page like metal has. |
| emergency roof repair | `/services/roof-repair` | Urgency intent (24/7, tarping, same-day) is distinct from general repair; a dedicated page would convert better and match the "emergency" SERP language. |
| flat roof repair | `/commercial` | Distinct system (TPO/EPDM/modified bitumen), distinct audience and maintenance story; currently homeless except for the commercial page. |

### B. Content-calendar candidates (need a guide/article; site has no blog/guides section yet)

| Keyword | Interim home | Notes |
|---|---|---|
| how long does a roof last | `/faq` | Lifespan-by-material guide. Low conversion on its own; supports replacement decisions. |
| when should I replace my roof | `/faq` | Decision guide; medium conversion (feeds replacement). |
| best roofing materials | `/faq` | Materials comparison guide; pairs with the metal-vs-shingles section. |
| roof repair vs replacement | `/faq` | Decision guide; medium conversion (feeds both repair and replacement). |
| signs of roof damage | `/services/roof-inspection` | Signs guide feeding the inspection CTA; medium conversion. |
| roof maintenance checklist | `/services/roof-inspection` | Seasonal checklist; low direct conversion, good for return visits and inspection leads. |

### C. Weak fit (has a home, but cannot compete yet)

| Keyword | Interim home | Blocker |
|---|---|---|
| best roofing company | `/` | "Best" is review-led. No real reviews/testimonials exist on the site yet — do not target aggressively until they do. |

---

## On-page additions needed (no new URL — add a section to the mapped page)

| Page | Add | Serves |
|---|---|---|
| `/services/roof-replacement` | Cost section with tables (by material, by home size), dated 2026 | roof replacement cost; roof replacement cost 2026; how much does a new roof cost |
| `/services/roof-repair` | Published price ranges; emergency/24-7 section; leak-repair section | affordable roof repair; emergency roof repair; roof leak repair |
| `/services/roof-inspection` | Cost section (~$150–$400, often free with repair); seasonal maintenance checklist | roof inspection cost; roof maintenance checklist; signs of roof damage |
| `/services/hail-damage-roof-repair` | Step-by-step insurance-claim section (document, report, adjuster, deductible) | hail damage roof insurance claim |
| `/services/metal-roofing` | Metal-vs-shingles comparison section (cost, lifespan, storm performance) | metal roof vs shingles; best roofing materials (partial) |

---

## SERP-check log (13 grouped searches, 2026-12-06)

1. `roofing contractor` — local map pack + local contractors.
2. `roofing company near me / best roofing company` — local map pack + local contractors.
3. `roof replacement cost 2026 / how much does a new roof cost` — cost guides/calculators (Apple Roofing citing Fixr Feb 2026, Roofing Scout, HomeSimple, Austin Roofing calculator).
4. `roof repair vs replacement / signs of roof damage` — local roofer decision guides (Runhome, LaRocco, Clearwater) + Owens Corning.
5. `residential roofing / commercial roofing services` — local contractors.
6. `hail damage roof repair / insurance claim / storm damage roofing` — hail guides (roofingcontractors.org, USA Roof Repair, G&G Law Group, Vera Roofing TX).
7. `emergency roof repair / roof leak repair near me` — local map pack (leak specialists, 24/7 firms).
8. `how long does a roof last / best roofing materials / metal roof vs shingles` — SERVPRO lifespan guide, local comparison guides (Becker, Lamar, Valley Pro).
9. `roof inspection cost / flat roof repair / roof maintenance checklist` — flat-roof checklists (Driftwood, ProFindr, A. Fricker, Texas Home Exteriors) + Angi.
10. `free roofing estimate / affordable roof repair / wind damage roof repair` — local repair pages with published price ranges (Miami/LA), wind-damage service pages.
11. `roof replacement / roof installation service / cost guide` — cost guides (Strategic Era, Lumberama, PriceReality, QualityDays).
12. `metal roofing cost pros cons / asphalt shingle roofing` — METALCON, Bob Vila, NerdWallet, local comparisons (TNT, Simply Roofing AZ).
13. `roof inspection / when should I replace my roof / signs you need a new roof` — Atrium, Kin, Angi, Georgia Roof Guide.

**Not SERP-checked individually (inferred from a grouped search):** roofing services, roof repair, roof installation, roof inspection, storm damage roofing, roofing contractor near me, free roofing estimate, affordable roof repair, roof inspection cost, flat roof repair — each was covered inside one of the grouped queries above; see the CSV `competition_notes` for which.
