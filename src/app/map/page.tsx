import Link from "next/link";
import { STATE_PAGES } from "@/data/states";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { StateMap } from "@/components/StateMap";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing Service Area Map | PeakGuard Roofing",
  description:
    "See all 31 PeakGuard Roofing service states on one map. Tap a marker to open that state's roofing page — roof replacement, repair, and storm damage help, matched locally by ZIP code.",
  path: "/map",
});

export default function MapPage() {
  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Service Areas", href: "/service-areas" },
              { label: "Map" },
            ]}
          />
        </div>
      </div>

      {/* Header */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Service Area Map
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Roofing coverage, on one map
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            Every state PeakGuard covers so far, in one place. Tap a marker
            to open that state&apos;s roofing page — what to watch for on a
            roof there, the metros we help around, and the services available.
            Your exact coverage is always confirmed by ZIP code.
          </p>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="h-[62vh] min-h-[420px] overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <StateMap states={STATE_PAGES} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-500">
            Each marker sits on the state&apos;s largest metro area. Markers
            are a guide to coverage, not office locations — PeakGuard is a
            nationwide referral service and does not operate a branch office
            in any city. Map data © OpenStreetMap contributors.
          </p>
        </div>
      </section>

      {/* All states, as links */}
      <section className="bg-mist py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            All {STATE_PAGES.length} states
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STATE_PAGES.map((s) => (
              <Link
                key={s.slug}
                href={`/service-areas/${s.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="text-lg font-bold text-navy group-hover:text-orange">
                  Roofing in {s.name} →
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                  {s.cities.join(", ")}
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 leading-relaxed text-slate-600">
            The remaining 19 states are being added gradually — this map
            grows as new state pages go live.{" "}
            <Link href="/service-areas" className="font-bold text-orange hover:text-orange-dark">
              How coverage works →
            </Link>
          </p>
        </div>
      </section>

      <CtaBanner
        title="Find out if a local roofer covers your area"
        text="Request a free estimate with your ZIP code and a local roofing professional will contact you to schedule a free inspection — free and with no obligation."
      />
    </>
  );
}
