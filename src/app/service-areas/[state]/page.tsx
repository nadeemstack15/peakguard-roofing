import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { STATE_PAGES, type StatePageData } from "@/data/states";
import { getService } from "@/data/services";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceCard } from "@/components/ServiceCard";
import { breadcrumbJsonLd, pageMetadata, truncateDescription } from "@/lib/seo";

/**
 * One page per state (31 in the first batch). Content lives in
 * src/data/states.ts — unique keyword, intro, local climate notes, metros,
 * and map coords per state. No fake offices, numbers, or reviews anywhere.
 */

export function generateStaticParams() {
  return STATE_PAGES.map((s) => ({ state: s.slug }));
}

function findState(slug: string): StatePageData | undefined {
  return STATE_PAGES.find((s) => s.slug === slug);
}

function titleCaseKeyword(keyword: string): string {
  return keyword
    .split(" ")
    .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function firstSentence(intro: string): string {
  const s = intro.split(". ")[0] ?? intro;
  return s.endsWith(".") ? s : `${s}.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const data = findState(state);
  if (!data) {
    return pageMetadata({
      title: "Service Areas",
      description:
        "PeakGuard Roofing connects homeowners across the United States with experienced local roofing professionals.",
      path: "/service-areas",
    });
  }
  const capKeyword = titleCaseKeyword(data.keyword);
  const description = truncateDescription(
    `${capKeyword} with PeakGuard Roofing. ${firstSentence(data.intro)}`,
  );
  return pageMetadata({
    title: `${capKeyword}`,
    description,
    path: `/service-areas/${data.slug}`,
    image: `/images/states/${data.slug}.jpg`,
  });
}

/** Key services linked from every state page. */
const KEY_SERVICES = [
  "roof-replacement",
  "roof-repair",
  "storm-damage-roof-repair",
  "metal-roofing",
];

/** Great-circle distance in km between two lat/lng points (haversine). */
function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** The 6 geographically nearest states by lat/lng, excluding itself. */
function nearestStates(data: StatePageData): StatePageData[] {
  return STATE_PAGES.filter((s) => s.slug !== data.slug)
    .map((s) => ({ state: s, km: haversineKm(data, s) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, 6)
    .map((x) => x.state);
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const data = findState(state);
  if (!data) notFound();

  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  const keyServices = KEY_SERVICES.map((slug) => getService(slug)).filter(
    (s): s is NonNullable<ReturnType<typeof getService>> => Boolean(s),
  );
  const nearby = nearestStates(data);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Service Areas", href: "/service-areas" },
    { label: data.name },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd(
              crumbs.map((c) => ({
                name: c.label,
                path: c.href ?? `/service-areas/${data.slug}`,
              })),
            ),
          ),
        }}
      />

      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={crumbs} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Roofing in {data.name}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              {data.headline}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{data.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/get-a-free-estimate"
                className="rounded-full bg-orange px-7 py-3.5 text-center text-base font-bold text-white shadow-lg transition hover:bg-orange-dark"
              >
                Get a Free Roofing Estimate
              </Link>
              <a
                href={phoneHref}
                className="rounded-full border-2 border-white px-7 py-3.5 text-center text-base font-bold text-white transition hover:bg-white hover:text-navy"
              >
                Call Now: {phoneDisplay}
              </a>
            </div>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={`/images/states/${data.slug}.jpg`}
                alt={data.imageSubject}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {data.imageSubject} — stock photo
              {data.photoCredit ? ` by ${data.photoCredit} (Pexels)` : ""}, for
              illustration only; not a PeakGuard project.
            </p>
          </div>
        </div>
      </section>

      {/* Local notes — what to watch for on a roof in this state */}
      <section className="bg-mist py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            What to watch for on a {data.name} roof
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {data.localNotes.map((note) => (
              <article
                key={note.slice(0, 32)}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-orange/10 text-xl font-bold text-orange"
                >
                  ✓
                </span>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">{note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Local detail — what makes roofing in this state different */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            Roofing in {data.name}: what makes it different
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
            {data.localDetail}
          </p>
        </div>
      </section>

      {/* Cities covered */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            Where we help in {data.name}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
            PeakGuard connects homeowners with local roofing professionals
            around these {data.name} metros — and beyond. Your exact coverage
            is confirmed by ZIP code when you request an estimate; we never
            claim a local office we do not have.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {data.cities.map((city) => (
              <li
                key={city}
                className="rounded-full border border-slate-200 bg-mist px-5 py-2.5 text-sm font-bold text-navy"
              >
                {city}
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link
              href="/map"
              className="text-sm font-bold text-orange hover:text-orange-dark"
            >
              See all 31 states on the map →
            </Link>
          </p>
        </div>
      </section>

      {/* Key services */}
      <section className="bg-mist py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            Roofing services in {data.name}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {keyServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <p className="mt-8">
            <Link
              href="/services"
              className="inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy/90"
            >
              View all roofing services →
            </Link>
          </p>
        </div>
      </section>

      {/* Nearby states */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            More states we cover
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {nearby.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/service-areas/${s.slug}`}
                  className="inline-block rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-navy transition hover:border-orange hover:text-orange"
                >
                  Roofing in {s.name} →
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/service-areas"
                className="inline-block rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy/90"
              >
                All service areas →
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBanner
        title={`Need roofing help in ${data.name}? Start with a free estimate.`}
        text="Tell us about your roof and a local roofing professional will inspect it and give you a clear, written estimate — free and with no obligation."
      />
    </>
  );
}
