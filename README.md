# PeakGuard Roofing — Premium USA Roofing Lead Generation Website

A complete, original Next.js website for **PeakGuard Roofing**, a nationwide
roofing contractor lead-generation business (rank-and-rent model). It builds
trust with American homeowners, generates qualified roofing leads, and is
ready for future LeadSmart call tracking, Local SEO, AEO, and GEO work.

**Live:** https://roofing-website-sooty.vercel.app (Vercel, nadeemstack15 account — deployed 6 Dec 2026, production). **GitHub:** https://github.com/nadeemstack15/peakguard-roofing (73 files, commit cfaeb35f).
**Tech:** Next.js 16.5 (App Router), React 19, TypeScript, Tailwind CSS 4.
Standard build (NOT static export) so API routes can be added later for
LeadSmart / form handling.

## Quick start

```bash
cd roofing-website
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (must exit 0)
npm start        # serve the production build
```

## Project structure

```
src/
  app/
    layout.tsx            Root layout: fonts, Header/Footer, JSON-LD, GA/GTM (conditional)
    page.tsx              Homepage (hero, services, Why Choose Us, gallery, process,
                          inspection CTA + compact form, FAQs, final conversion)
    globals.css           Tailwind v4 theme (brand colors, fonts, animations)
    icon.png              Favicon (peak mark cropped from the user's logo)
    apple-icon.png        Apple touch icon (same peak mark)
    not-found.tsx         404 page
    about/                About the referral model
    services/             Hub (all 12 services) + 7 service pages
    residential-roofing/  Residential roofing page
    commercial-roofing/   Commercial roofing page
    service-areas/        Hub (31-state grid) + [state]/ dynamic state pages
    map/                  Interactive Leaflet map, 31 state markers
    contact/              Contact + full estimate form
    get-a-free-estimate/  Full estimate form + what happens next
    thank-you/            Form confirmation page (noindex)
    faq/                  Full FAQ page (FAQPage JSON-LD)
    privacy-policy/       Privacy policy
    terms-and-conditions/ Terms & conditions
  components/
    Logo.tsx              User's real logo (header JPG + footer PNG + favicon)
    Header.tsx            Announcement bar + nav (desktop dropdown, mobile menu)
    Footer.tsx            Footer with service/company links
    Breadcrumbs.tsx       Accessible breadcrumb trail
    Faq.tsx               Accessible accordion
    ServiceCard.tsx       Service grid card
    CtaBanner.tsx         Navy CTA banner
    EstimateForm.tsx      Lead form (full + compact variants)
    ServicePage.tsx       Reusable service page template
    FloatingCallButton.tsx  Fixed Call Now button, every page (no client JS)
    StateMap.tsx / LeafletMap.tsx  /map/ — Leaflet map, browser-only (ssr: false)
  config/
    site.ts               SINGLE SOURCE OF TRUTH: brand, phone, email, GA/GTM,
                          LeadSmart placeholders, service areas
  data/
    services.ts           All 12 services: copy, benefits, process, FAQs
    states.ts             31 state pages: keyword, intro, local notes, metros,
                          image subject, photo credit, map coords
  lib/
    seo.ts                Metadata helper + JSON-LD builders
    tracking.ts           Guarded dataLayer push, UTM + landing-page capture
public/
  images/                 Local photos (Pexels) + IMAGE_CREDITS.md
                          (images/states/ = one skyline per state)
  robots.txt              Allows all except /thank-you
  sitemap.xml             All 50 public routes (18 + 31 states + /map/)
```

## Change the brand, phone, or email — one file

Edit **`src/config/site.ts`** only. Everything else reads from it:

| Setting | Where | Notes |
|---|---|---|
| Brand name | `siteConfig.brandName` | Updates header, footer, titles, JSON-LD |
| Phone | `phoneDisplay` / `phoneHref` | **PLACEHOLDER (800) 555-0100 — replace with a real number or a LeadSmart tracking number before launch. Never publish the placeholder.** |
| Email | `siteConfig.email` | Placeholder `info@peakguardroofing.com` — replace with the real inbox |
| Domain | `siteConfig.siteUrl` | Intended domain `https://www.peakguardroofing.com` (not yet registered) |
| GA4 / GTM | `ga4MeasurementId` / `gtmId` | EMPTY = no snippet is emitted. Set a real ID to enable. |
| LeadSmart | `siteConfig.leadSmart` | Placeholders only — see below |
| Service areas | `siteConfig.serviceAreas` | Starts EMPTY of fake entries on purpose |

## Services — how to add a route

All 12 services live in **`src/data/services.ts`** with full copy (intro,
benefits, process, FAQs, related services). 9 are routed now; 3 are hub-only:

- **Routed (9):** Roof Replacement, Roof Repair, Roof Installation, Roof
  Inspection, Storm Damage, Hail Damage, Metal Roofing, Residential,
  Commercial.
- **Hub-only (3):** Wind Damage Roof Repair, Asphalt Shingle Roofing,
  Emergency Roof Repair — full rich sections on `/services` (with `#slug`
  anchors), no standalone route yet.

To promote a hub-only service to a full route, add **one folder + one file**:

```
src/app/services/wind-damage-roof-repair/page.tsx
```

```tsx
import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("wind-damage-roof-repair")!;

export const metadata = pageMetadata({
  title: "Wind Damage Roof Repair",
  description: "…unique description…",
  path: "/services/wind-damage-roof-repair",
  image: service.heroImage,
});

export default function Page() {
  return <ServicePage service={service} />;
}
```

Then set `route: "/services/wind-damage-roof-repair"` on that service in
`src/data/services.ts` so cards, nav, and footer link to it. (For
Residential/Commercial the route is top-level, e.g. `/residential-roofing`.)

## Lead form

**Fields:** Full Name, Phone, Email, Property ZIP, Property Type, Roofing
Service Needed, Project Description, Preferred Contact Method. Full variant on
`/get-a-free-estimate` and `/contact`; compact variant (name, phone, ZIP,
service) on the homepage inspection CTA.

- Client-side validation with inline errors and focus management.
- UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`,
  `utm_content`, `gclid`, `fbclid`) are captured into hidden fields from the
  URL, plus landing page + referrer.
- On valid submit the form fires a guarded
  `dataLayer.push({ event: "lead_form_submit", ... })` (no-op without GTM)
  and redirects to `/thank-you`.
- **Spam protection:** a honeypot field (`website`, hidden from real users)
  is present. If it is filled, the submission is treated as spam — the
  visitor still sees the thank-you page, but no lead event fires. No backend
  is wired yet; submissions currently validate client-side and show the
  thank-you page.

## LeadSmart integration

**Form: INSTALLED 16 Dec 2026** (pending live — see the pending-items
entry below; Vercel deploy block). LeadSmart issued the embed code:
"Get a Free Estimate" button (category 15 Roofing, funnel 3, affiliate
`muhammadnhrt1`) in the header + homepage hero via
`src/components/LeadSmartButton.tsx`, embed script in the root layout
`<head>` (`src/app/layout.tsx`, plain parser-blocking script because it
uses `document.write`). Values in `siteConfig.leadSmart`
(`formApiKey`, `formAffiliateSource`, `formCategory`, `formFunnel`).
The old no-backend `EstimateForm` now renders the LeadSmart button
block instead of collecting details it could not deliver.

1. **Phone:** set the LeadSmart tracking number in `siteConfig.leadSmart.trackingNumber`
   (or replace `phoneDisplay`/`phoneHref` directly). Every `tel:` link and
   header/footer CTA uses the config value, so the whole site updates at once.
   Still pending — phone remains the (800) 555-0100 placeholder.
2. **Form leads:** delivered by the LeadSmart embed form above; no
   site-side API route/webhook is needed for it.
3. **Analytics:** set `ga4MeasurementId` and/or `gtmId` in config. The
   snippets are emitted only when the IDs are set; the form's
   `lead_form_submit` dataLayer event then flows to GTM/GA4 as a conversion
   event. Create the matching GTM trigger + GA4 conversion in the GA4/GTM
   dashboards.
4. **Call tracking:** the `tel:` links already use the single config number,
   so swapping in a LeadSmart dynamic number is a one-line change.

## Nationwide targeting — the honest model

PeakGuard Roofing is a **referral service**: it connects homeowners with
local roofing professionals. The site does **not** claim a physical office in
any city or state and does not list fake locations. Since 6 Dec 2026 it has
**31 state pages** (`/service-areas/[state]/`, content in
`src/data/states.ts`: unique keyword, human-feeling intro, 3 local climate
notes, biggest metros, one real Pexels skyline photo each) plus an
**interactive map** (`/map/`, Leaflet, one marker per state linking to its
page). The remaining 19 states are added gradually; the 50-page cap the user
set (19 pages + 31 states) is respected — the map page is the one extra.
`/service-areas` lists all 31 states and explains the model; the states are
also configured in `siteConfig.serviceAreas` (add one only when a real local
partner covers it).

## SEO foundation (technical only)

- Unique title + meta description + canonical per page; Open Graph + Twitter
  cards; `robots.txt`; `sitemap.xml` (50 routes: 18 original + 31 states +
  `/map/`; `/thank-you` excluded and `noindex`).
- JSON-LD: Organization schema site-wide (name, URL, phone, email — **no
  fake address or ratings**); BreadcrumbList + FAQPage on service pages;
  FAQPage on `/faq`.
- Semantic HTML, heading hierarchy, image alt text, internal linking,
  breadcrumbs on inner pages, clean URLs. No mass keyword pages.

## Images

All photos are free Pexels-licence images, downloaded and served locally from
`public/images/`. Full photographer + source credits:
`public/images/IMAGE_CREDITS.md`. Captions are generic descriptions — no photo
is presented as a PeakGuard project or customer home. No AI-generated photos
of people. State-page heroes live in `public/images/states/` (one skyline per
state, 1600px wide, all landscape, photographer credited on the page and in
the credits file). Note: the Hartford photo is a street-level downtown view —
the best landscape daytime option Pexels had for that city.

## Logo & hero (6 Dec 2026 — user's own logo + video hero)

- **Logo is the user's own artwork** (sent by him 6 Dec 2026), NOT the
  placeholder SVG: `public/logo-peakguard.jpg` in the white header,
  `public/logo-peakguard-footer.png` (transparent, navy wordmark recoloured
  white) in the navy footer, peak mark as favicon (`src/app/icon.png` 512px
  + `src/app/apple-icon.png` 180px; the old `src/app/icon.svg` was deleted).
- **Hero is a muted looping video**: free Pexels aerial drone footage of
  suburban homes with shingled roofs, `public/videos/hero-roofing.mp4`
  (20s, 1280×720, 6.6 MB, trimmed + compressed from the 42s original;
  autoplay, muted, loop, playsInline, poster `/images/hero.jpg`). Credits:
  `public/videos/VIDEO_CREDITS.md` (Pexels video 17170558; photographer not
  identified from the file — no metadata).
- **Hero headline is 3D Anton** (`--font-hero`, `.text-3d` /
  `.text-3d-orange` in `src/app/globals.css`, hero H1 only): "Your Roof.
  Done Right." — hero text is minimal on purpose: H1 + 2 CTAs + the
  4-word trust line "Free Estimate · No Obligation". No badge pill, no
  paragraph. Other sections untouched.

## Floating Call Now button (6 Dec 2026)

- `src/components/FloatingCallButton.tsx`, rendered in `src/app/layout.tsx`
  after `<Footer />`, so it shows on EVERY page.
- Plain anchor — no client JS. `href` comes from `activePhoneHref()` in
  `src/config/site.ts`, so a future LeadSmart tracking number is picked up
  automatically. `aria-label="Call PeakGuard Roofing now"`.
- Fixed bottom-right (`bottom-4 right-4`, `bottom-5 right-5` from `sm` up),
  `z-50`, rounded-full, gradient orange `#F47B20` → amber `#FF9A3D`, white
  bold "Call Now" text + phone SVG icon, large shadow, subtle `animate-ping`
  pulse ring behind it, hover scale-up. Compact so it never covers page
  content badly.

## Deploy (Vercel — DONE 6 Dec 2026)

**Live:** https://roofing-website-sooty.vercel.app (production alias; deployment URL https://roofing-website-aqum2hamg-nadeemstack15.vercel.app). **GitHub repo:** https://github.com/nadeemstack15/peakguard-roofing (73 files, commit cfaeb35f, verified live 200 on homepage, service page, estimate page and sitemap; no Vercel Authentication wall).

**Second deploy 6 Dec 2026 (evening PKT):** state pages (31) + `/map/` + floating Call Now button — build 56 static pages, production https://roofing-website-sooty.vercel.app (deployment https://roofing-website-cpl1lw7ik-nadeemstack15.vercel.app), live-verified 200 on homepage, 4 state pages, `/map/`, sitemap (50 URLs) and a state image; unknown state slug correctly 404s.

**Third deploy 6 Dec 2026 (evening PKT):** title-tag fix — every page now renders exactly one ` | PeakGuard Roofing` suffix (page titles are bare; the root-layout template adds the suffix; the homepage carries its suffix explicitly because the template does not apply to the `/` route itself). Verified locally on home, FAQ, Texas and map titles before deploy.

**Fourth deploy 6 Dec 2026 (evening PKT):** light / dark mode toggle — header button (desktop + mobile, sun/moon icon), default Light; first visit follows the system preference, a saved choice in `localStorage` (`peakguard-theme`) always wins; inline boot script in `layout.tsx` applies the theme before first paint (no flash). Dark theme re-skins all pages via a `.dark` override layer in `globals.css` (Tailwind 4 class strategy, `@custom-variant dark`); brand orange/navy kept, header logo sits on a white plate in dark mode, Leaflet map tiles dimmed with dark popups/controls. Verified locally with screenshots (home, service, Texas, map, FAQ, estimate — desktop + mobile, both themes) before deploy.

**Fourth deploy 6 Dec 2026 (evening PKT):** full SEO + AEO + GEO pass — `siteUrl` corrected to the live Vercel URL (was pointing at peakguardroofing.com, a domain we do not own); dynamic `sitemap.ts` + `robots.ts` generated from config (static files deleted); Organization JSON-LD no longer publishes the placeholder phone/email; Service JSON-LD added on all 7 service pages; state pages gained one unique paragraph each + geographically-nearest states + word-boundary meta descriptions; hero video compressed 6.6 MB → 2.3 MB with `preload="none"`; 404 page got its own metadata; 2 AEO FAQs added (replacement cost factors, hail insurance-claim process); roof-replacement description trimmed to 155 chars. Build 56 static pages. Deployment https://roofing-website-cp0sgh9d6-nadeemstack15.vercel.app, live-verified (canonicals, sitemap 50 URLs, robots, Service schema, video size, 404). Full strategy docs in `docs/seo/` (audit, keyword research, mapping, architecture, location roadmap, AEO, GEO, content calendar, backlink strategy, LeadSmart plan, GSC plan, implementation report).

**Fifth deploy 6 Dec 2026 (night PKT):** header change — "Get a Free Estimate" button removed from the header (desktop + mobile menu); phone button restyled to solid orange (`bg-orange`, same orange as the removed button) with darker-orange hover (`hover:bg-orange-dark`), same size/icon/number/`tel:` link. The `/get-a-free-estimate` page and the estimate forms on the homepage and contact page are still live (header-only change, per the user's "other sections unchanged" rule) — removing the whole form flow is a separate decision. Verified locally with screenshots (desktop header + mobile menu) before deploy.

**Sixth deploy 6 Dec 2026 (night PKT):** estimate form flow removed completely (user decision) — `/get-a-free-estimate` route, `EstimateForm` component and `/thank-you` page deleted (local copies kept in recoverable trash for 30 days); every estimate CTA site-wide (hero, service pages, state pages, CTA banner, footer, services hub, about, FAQ, service-areas, 404) now calls the phone (`tel:` link) instead; homepage inspection section and contact page no longer show a form; form mentions in FAQ/About/service-areas copy and the privacy policy rewritten for phone/email contact; sitemap now 49 URLs; robots no longer disallows `/thank-you`. The site is call-only for leads until LeadSmart is connected. Verified locally (build exit 0; estimate + thank-you routes 404; sitemap 49 URLs; no `get-a-free-estimate` reference left in code) with screenshots before deploy.

**Seventh deploy 6 Dec 2026 (night PKT):** the three estimate texts the user circled on his phone screenshot removed from the homepage — hero subtext "Free Estimate · No Obligation" and the two trust-highlight cards "Free Roof Inspections" and "No-Obligation Estimates" (two cards remain: "Experienced Local Roofers", "All Roof Types Covered"). Note: the announcement bar still says "Free roof inspections & estimates — no obligation" and a few lines further down the homepage (process steps, "why choose us") still mention free estimates, because the service still offers them by phone — removing those is a further user decision. Verified locally (build exit 0; 0 occurrences of the three texts on the homepage) with mobile dark-mode + desktop screenshots before deploy.

**Eighth deploy 6 Dec 2026 (night PKT):** estimate form flow RESTORED (user decision, after LeadSmart Support confirmed the Forms option is the way to get the free-estimate form) — the 3 deleted files recovered from trash (`/get-a-free-estimate` page, `EstimateForm` component, `/thank-you` page) and every estimate CTA, text and form mention reverted to its pre-removal state (hero, service pages, state pages, CTA banner, footer, services hub, about, FAQ, service-areas, 404, contact page form, sitemap back to 50 URLs, robots `/thank-you` disallow, privacy policy). The header stays as approved (solid orange phone button, no estimate button in the header). IMPORTANT: the restored form still has no backend — it only redirects to the thank-you page. It must NOT be treated as sending leads until LeadSmart activates Forms and the Form Code + Header Code are installed (LeadSmart application submitted separately, pending Support). Verified locally (build exit 0, 58 pages; estimate + thank-you pages 200; sitemap 50 URLs) with screenshots before deploy.

**How it was deployed:** Vercel CLI was logged in as nadeem-dev03, then switched with `npx vercel logout` and `npx vercel login` as nadeemstack15@gmail.com (device auth, code confirmed by the user; CLI shows the account as `nadeemstack15-5413`). Project created as `nadeemstack15/roofing-website` (directory default name — rename to `peakguard-roofing` in the dashboard if the URL should say PeakGuard). Deployed with `npx vercel --prod --yes`; Vercel build passed in 51s (22 static pages).

**Targets (confirmed 6 Dec 2026):**

- **GitHub repo:** `github.com/nadeemstack15/peakguard-roofing`.
  Account is **nadeemstack15**, NOT nadeem-dev03 or Nadeem-dev01.
- **Vercel:** deployed under the **nadeemstack15** Vercel account (tied to
  `nadeemstack15@gmail.com`), NOT nadeem-dev03's Vercel.

**Login switch (already done at deploy time):** the Vercel CLI on this
machine was logged in as **nadeem-dev03**. It was switched with:

```bash
npx vercel logout
npx vercel login        # sign in as nadeemstack15@gmail.com
npx vercel whoami       # verify it shows the nadeemstack15 account
```

Then deploy:

```bash
npm run build
npx vercel --prod   # or connect the repo in the Vercel dashboard
```

Set the production domain to the purchased domain and update
`siteConfig.siteUrl` to match. No environment variables are required until
GA4/GTM/LeadSmart IDs are added.

## Pending items (not done — needs the user)

- [ ] **Replace the placeholder phone (800) 555-0100** with a real number or
      a LeadSmart tracking number (`src/config/site.ts`).
- [ ] **Replace the placeholder email** `info@peakguardroofing.com` with the
      real inbox.
- [ ] **Buy + connect the domain** — CHECKED 6 Dec 2026: `peakguard.com`
      is NOT available (registered since 2005, GoDaddy) and
      `peakguardroofing.com` is also taken (no live site on either);
      `peakguardroof.com` taken too. Available: `peakguardroofingusa.com`,
      `getpeakguard.com`, `peakguardusa.com` (prices not checked yet).
      After purchase, update `siteConfig.siteUrl`.
- [ ] **Set GA4 / GTM IDs** in config (currently empty — no snippets emitted). See `docs/seo/gsc-monitoring-plan.md` for the setup steps.
- [ ] **Google Search Console property** — none exists yet. URL-prefix property for the Vercel URL first; Domain property after a custom domain is bought. See `docs/seo/gsc-monitoring-plan.md`.
- [ ] **LeadSmart account + webhook** — wire the form backend (see above). Tracking architecture is code-ready (`src/lib/tracking.ts`, `src/config/site.ts` leadSmart fields); plan in `docs/seo/leadsmart-tracking-plan.md`.
- [x] **GitHub repo created + code pushed** `nadeemstack15/peakguard-roofing`
      (6 Dec 2026, 73 files).
- [x] **Deployed to Vercel under the nadeemstack15 account** (6 Dec 2026) —
      https://roofing-website-sooty.vercel.app. Project name on Vercel is
      `roofing-website` (directory default); rename to `peakguard-roofing`
      in the dashboard if the URL should say PeakGuard.
- [x] **State pages (31) + service-area map live** (6 Dec 2026) —
      `/service-areas/[state]/` + `/map/`; remaining 19 states added
      gradually. `siteConfig.serviceAreas` now lists the 31 states.
- [x] **Floating Call Now button live on every page** (6 Dec 2026); the
      number follows `activePhoneHref()` (LeadSmart number when set).
- [x] **Title tags fixed** (6 Dec 2026) — one ` | PeakGuard Roofing`
      suffix per page (was doubled on hub/utility pages); homepage suffix
      is explicit because the layout template skips the `/` route.
- [x] **Full SEO + AEO + GEO pass** (6 Dec 2026) — canonical/sitemap/
      robots host corrected to the Vercel URL; Service JSON-LD; state-page
      unique paragraphs + nearest-neighbour states; hero video 6.6 → 2.3 MB;
      2 AEO FAQs; strategy docs in `docs/seo/` (12 files).
- [x] **Light / dark mode toggle** (6 Dec 2026) — header button on
      desktop + mobile; Light default, system preference on first visit,
      saved choice in `localStorage`; no flash on load; every page
      verified in both themes (desktop + mobile screenshots).
- [ ] Optional: promote Asphalt Shingle / Emergency Repair from hub
      sections to full routes (one folder each — see above).
- [x] **Keyword-plan page changes** (13 Dec 2026, user-approved; domain
      purchase deferred — canonicals stay on the Vercel URL). Plan:
      `keyword-plan-2026-12-13.md`. Added three service pages with
      ~1,000-word keyword-focused content (main keyword in headings,
      secondary keywords in paragraphs, attributed Angi/HomeAdvisor cost
      ranges only): `/services/roof-leak-repair`,
      `/services/gutter-installation`, `/services/flat-roofing`.
      Merges: Wind Damage is now a section inside Storm Damage;
      Roof Installation is a section inside Roof Replacement (with an
      attributed cost section); Residential Roofing folded into a new
      homepage content section. Old URLs 301-redirect via
      `next.config.ts` (`/services/roof-installation` →
      `/services/roof-replacement`, `/services/wind-damage-roof-repair`
      → `/services/storm-damage-roof-repair`, `/residential-roofing` →
      `/`). Service data gained an optional `sections` field rendered by
      `ServicePage`; nav, footer, hub, homepage featured services, and
      sitemap updated (sitemap lastModified 2026-12-13). Phone remains
      the (800) 555-0100 placeholder from `src/config/site.ts`; estimate
      form still has no backend until LeadSmart codes are installed.
- [ ] **LeadSmart estimate form installed** (16 Dec 2026, user supplied
      the exact embed code; **PENDING LIVE** — committed to `main`, but
      Vercel has not been deploying commits since 13 Dec, so verify on
      the live URL before treating the form as live). Category 15
      (Roofing), funnel 3, affiliate `muhammadnhrt1`. "Get a Free
      Estimate" button (`polyares-quote-button`, `src/components/
      LeadSmartButton.tsx`) in the header (desktop + mobile menu) and
      homepage hero; embed script in the root layout `<head>` as a
      plain parser-blocking script (it uses `document.write` — never
      load it async/deferred). The old hand-built `EstimateForm` (no
      backend, thank-you redirect only) was replaced with the LeadSmart
      button block on the homepage, `/get-a-free-estimate` and
      `/contact`, so no page collects lead details it cannot deliver.
      Form values live in `siteConfig.leadSmart` (`src/config/site.ts`).
      Phone is still the (800) 555-0100 placeholder — LeadSmart has not
      issued a tracking number yet. Test submission + lead arrival in
      LeadSmart Reporting still to confirm once live.
