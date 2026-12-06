# PeakGuard Roofing — LeadSmart + Conversion Tracking Plan

Date: 6 Dec 2026. Status: **PLAN ONLY — nothing is live.** No LeadSmart
account, tracking number, webhook, or GA4/GTM ID exists yet. This document
describes the architecture that is already code-ready and the exact steps
that turn it on. Do not claim any integration is active until it is tested
end to end.

## What is already in the code (verified 6 Dec 2026)

- `src/config/site.ts` — `leadSmart: { trackingNumber, campaignId,
  webhookUrl }`, all empty. `activePhoneDisplay()` /
  `activePhoneHref()` return the LeadSmart number automatically the moment
  `trackingNumber` is set — every phone display on the site (header,
  footer, hero CTAs, floating Call Now button) follows it. No page
  hard-codes a phone number.
- `src/lib/tracking.ts` — guarded helpers, all safe no-ops until GTM/GA4
  exists: `pushDataLayer(event)`, `readUtmParams()` (utm_source/medium/
  campaign/term/content, gclid, fbclid), `readLandingInfo()` (landing
  page + referrer).
- `src/app/layout.tsx` — GTM + GA4 snippets render ONLY when `gtmId` /
  `ga4MeasurementId` are set in config. Empty today = no snippet emitted.
- Estimate form (`src/components/EstimateForm.tsx`) — validation, thank-you
  redirect, UTM capture, honeypot. It currently has **no backend**: form
  submissions go nowhere until a LeadSmart webhook (or other endpoint) is
  configured. Do not advertise the form as "sending" leads until the
  endpoint is wired and tested.

## The activation sequence (in order)

1. **User: provision LeadSmart.** Create the account, get a tracking
   number, campaign ID, and webhook/postback URL. (User's step — dashboard.)
2. **Set the three values in `src/config/site.ts`** (`leadSmart.*`) + the
   GA4 measurement ID and GTM container ID in the same file. One config
   change, whole site updates. Commit + deploy.
3. **Wire the estimate form to the webhook.** The form must POST the lead
   (name, phone, ZIP, service, landing page, UTM params) to the LeadSmart
   endpoint and show the thank-you page only on success. Needs a small code
   change + a test submission. Never invent the endpoint URL.
4. **Test end to end before calling it live:** (a) click-to-call from the
   floating button and log a test call in LeadSmart; (b) submit a test
   estimate and confirm it arrives in LeadSmart with the right campaign,
   ZIP, and UTM values; (c) confirm GA4 receives the events.
5. **Only then** update the README (mark LeadSmart live) and tell the user.

## What gets tracked (event model)

| Event | Trigger | Data captured |
|---|---|---|
| `phone_call_click` | Any tel: link click (header, hero, floating button, footer) | Page URL, button location, timestamp |
| `estimate_form_start` | First field interaction on `/get-a-free-estimate` | Landing page, UTM params |
| `estimate_form_submit` | Successful form POST | Name/phone/ZIP/service, landing page, referrer, UTM params, campaign ID |
| `estimate_form_success` | Webhook accepted the lead | Lead ID returned by LeadSmart (if any) |
| `estimate_form_error` | Webhook rejected / network failure | Error reason (for debugging, not shown to the user) |
| `cta_click` | "Get a Free Estimate" button clicks | Source page, button location |

All events go through `pushDataLayer()` → GTM → GA4 (once configured).
Phone calls themselves are tracked by LeadSmart (call recordings/duration
per its plan) — the site only records the click that started the call.

## UTM + source discipline

- Every paid/social link to the site must carry `utm_source`, `utm_medium`,
  `utm_campaign`. The form already captures and forwards them.
- The thank-you page (`/thank-you`) is the conversion confirmation — it is
  `noindex` + robots-disallowed so it never appears in search or the sitemap.
- City/ZIP capture: the estimate form asks for ZIP; the lead payload must
  include it so LeadSmart can route to the right local roofer. Do not add
  city auto-detection (IP geolocation) without the user's approval.

## What this plan deliberately does NOT include

- No LeadSmart API credentials in the repo, in docs, or in chat — ever.
- No claim that calls are "qualified" until LeadSmart's own call scoring
  says so. A click is not a lead; a form submit is not a booked job.
- No call-tracking number rotation per page until the user approves the
  cost/complexity (one national tracking number first; per-state numbers
  only if LeadSmart supports it and the user wants it).
- No text-back / SMS automation — the static site has no phone provider;
  do not promise missed-call text-back.

## Open items for the user

- [ ] LeadSmart account + tracking number + campaign ID + webhook URL
- [ ] GA4 measurement ID (G-XXXXXXXXXX)
- [ ] GTM container ID (GTM-XXXXXXX)
- [ ] Decision: one national tracking number, or per-state numbers later?
- [ ] Test call + test form submission (with the user present, so the test
      lead is recognised and not billed as real)
