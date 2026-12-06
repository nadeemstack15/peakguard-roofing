# PeakGuard Roofing — GEO (Generative Engine Optimization) Report

Date: 6 Dec 2026. Goal: make PeakGuard's content easy for AI search
platforms (ChatGPT, Google Gemini, Perplexity, Microsoft Copilot) to
understand, extract, and cite accurately. GEO is a by-product of clear,
factual, well-structured content — not a separate trick layer.

## What makes content citable by AI engines (and what PeakGuard has)

| GEO factor | PeakGuard status (6 Dec 2026) |
|---|---|
| Clear factual explanations | Yes — service pages explain each service in plain language with process steps |
| Descriptive headings (H1/H2/H3) | Yes — one H1 per page, sane hierarchy (audit-verified) |
| Direct answers to real questions | Yes — FAQPage schema + visible FAQs; 2 AEO FAQs added this run (cost factors, hail claims) |
| Consistent brand information | Yes — one brand name, one tagline, one description, from `src/config/site.ts`; Organization JSON-LD on every page |
| Author / editorial information | Partial — see below |
| Trustworthy references | Partial — image credits files exist; article-level source citations await the `/guides/` section |
| Original research | No — nothing published yet; a dated-2026 cost-factor guide is the first candidate (content calendar) |
| Structured data | Yes — Organization, Service, BreadcrumbList, FAQPage (all valid, no invented fields) |
| Freshness signals | Weak — no publish/update dates on pages yet (see "to add") |

## Author and editorial framing (honest, no inventions)

The site's real framing is: **PeakGuard Roofing editorial team** — a
nationwide referral service, not a roofing crew, not a licensed contractor.
That framing is stated on the About page and in FAQ answers. GEO work must
keep it exactly:

- Never invent a named expert, author bio, license, or credential.
- Never claim "reviewed by a licensed roofer" — no such reviewer exists.
- The honest author line for future guides is "PeakGuard Roofing Editorial
  Team", with a short note on how content is written (research + local
  roofer input where genuinely obtained, sources cited).
- When a guide cites a figure (cost, lifespan, code), the source must be
  named and linked — a number without a source is not GEO, it is a liability.

## Brand consistency checklist (for every new page)

1. Brand name exactly "PeakGuard Roofing" (never "Peak Guard", "PeakGuard
   Roofing Co.", or a local variant).
2. Referral model stated the same way: connects homeowners with experienced
   local roofing professionals; does not operate its own crews; no offices
   claimed where none exist.
3. Phone/email shown only as the current placeholders until the real ones
   are set in `src/config/site.ts` — never hard-code a number in content.
4. Same service names everywhere (Roof Replacement, Roof Repair, Roof
   Installation, Roof Inspection, Storm Damage Roof Repair, Hail Damage
   Roof Repair, Metal Roofing).

## What to add (small, honest improvements)

- **Visible "last updated" dates** on service/state pages once content
  changes are tracked per page. Do not back-date; start from the next real
  edit. (Not added in this run — no per-page date tracking exists yet.)
- **Source citations in guides** when the `/guides/` section launches:
  every statistic or cost figure links to its published source.
- **About-page editorial note**: one paragraph on how PeakGuard content is
  written and checked. (Content-calendar task, not a code change.)

## What NOT to do

- No keyword stuffing, no "as an AI" bait, no hidden text, no fake
  citations, no invented expert quotes.
- No artificial citation tactics (linking to ChatGPT/Perplexity outputs,
  seeding Q&A sites with brand mentions, fake "as featured in" badges).
- No claiming AI-Overview or ChatGPT visibility that GSC/analytics cannot
  show. AI-search visibility is reported only from real referral data
  once GA4 is live (see `gsc-monitoring-plan.md`).

## How GEO success is judged

- AI engines quote the site's answers accurately (checked manually by
  searching the question on the platform — no tool measures this reliably
  today; say so plainly).
- Referral traffic from AI platforms appears in GA4 (source/medium) after
  it is set up — the honest metric, not a rank tracker.
- Brand mentions stay accurate: if an AI answer misstates PeakGuard (wrong
  phone, fake office, wrong service area), the fix is clearer on-site
  wording, not a complaint to the platform.
