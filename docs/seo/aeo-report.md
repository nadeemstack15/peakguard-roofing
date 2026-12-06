# PeakGuard Roofing — AEO (Answer Engine Optimization) Report

Date: 6 Dec 2026. Goal: make PeakGuard's real answers easy for Google
Featured Snippets, AI Overviews, voice search, and question-based search to
find and use. No placement is promised — AEO earns eligibility, not rank.

## What already existed (verified 6 Dec 2026)

- **FAQPage JSON-LD** on `/faq` (13 questions) and on every service page
  (each service's own FAQs, rendered by the shared `Faq` component).
- **Server-rendered FAQ content** — answers are in the HTML, not loaded by
  JavaScript, so answer engines can read them.
- **Direct-answer style**: most answers start with a clear yes/no or short
  statement, then explain. That is the correct AEO shape.

## FAQ coverage vs. the brief's 8 topics

| Topic (brief) | Covered | Where |
|---|---|---|
| Roofing costs | Yes | `/faq` ("How is a roof replacement priced?") + roof-replacement cost-factors FAQ (added Dec 2026, below) |
| Roof replacement | Yes | `/faq` (repair vs replace, lifespan) + roof-replacement service FAQs |
| Roof repair | Yes | Roof-repair service FAQs + `/faq` |
| Storm damage | Yes | Storm + hail service FAQs, `/faq` ("What should I do first?") |
| Insurance | Yes | `/faq` ("Will my insurance pay for storm damage?") + hail claim-process FAQ (added Dec 2026) |
| Roofing materials | Yes | `/faq` ("Which roofing material should I choose?") + metal-roofing FAQs |
| Roof inspections | Yes | Roof-inspection service FAQs + `/faq` |
| Roofing warranties | Partial | Hail page: "Will hail damage void my shingle warranty?" — a dedicated warranties FAQ is a content-calendar candidate |

## What was added in this run (6 Dec 2026)

1. **Roof-replacement cost-factors FAQ** (`src/data/services.ts`,
   roof-replacement entry): "What affects the cost of a roof replacement?"
   — lists the real factors (size/pitch, material, tear-off vs overlay,
   deck condition, ventilation/flashing, access, permits) and states plainly
   there is no single price. No invented price figures: a priced cost guide
   needs real published sources and is a content-calendar research task.
2. **Hail insurance-claim FAQ** (`src/data/services.ts`, hail-damage entry):
   "How does a hail damage insurance claim work?" — document → inspect →
   file promptly → adjuster visit → keep records, with the honest caveat
   that the insurer decides the claim. This is the highest-value AEO addition
   for the hail page: SERP research (see `keyword-to-url-mapping.md`) shows
   claim-process content wins hail/insurance queries.

Both render in the visible FAQ section AND in the page's FAQPage JSON-LD
(the ServicePage template emits both from the same data — one source,
no duplication drift).

## Gaps (not fixed in this run — honest status)

- **No cost tables or calculators.** Cost queries are won by detailed guides
  with tables. PeakGuard cannot publish prices without real cited sources.
  The content calendar's first cost article is a research task, not a
  writing task: gather 2–3 published 2026 sources first, then write.
- **No `/guides/` section.** The 6 informational keywords (how long a roof
  lasts, when to replace, best materials, repair vs replacement, signs of
  damage, maintenance checklist) are answered in brief on `/faq` today; full
  articles wait for the guides section + user approval.
- **Warranties coverage is thin** (one hail FAQ). A warranties FAQ/article
  belongs in the content calendar.
- **No "People Also Ask" monitoring yet.** PAA questions for the head terms
  were captured during keyword research; they should be re-checked monthly
  once GSC is live (see `gsc-monitoring-plan.md`).

## AEO rules for future content

1. One question → one direct answer first (1–3 sentences), then detail.
   Never bury the answer under an intro paragraph.
2. Answers must be true and checkable. No invented statistics, prices,
   timelines, or guarantees. "It depends" + the factors is a valid answer.
3. Every FAQ on a page must also be visible on that page (no schema-only
   FAQs — that is a spam signal).
4. Keep answers in the homeowner's language, not trade jargon. Define a
   term the first time it appears (underlayment, flashing, tear-off).
5. Never claim a featured snippet, AI Overview, or voice-answer placement.
   Report only what GSC shows (impressions/position for the query).
