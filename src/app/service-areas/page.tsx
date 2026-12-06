import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { STATE_PAGES } from "@/data/states";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Service Areas",
  description:
    "PeakGuard Roofing is a nationwide roofing referral service. Learn how coverage works, why we list no fake office locations, and how to check whether a local roofing professional covers your ZIP code.",
  path: "/service-areas",
});

const STEPS = [
  {
    title: "Tell us where you are",
    text: "Call us with your ZIP code and a short description of what your roof needs.",
  },
  {
    title: "We match you locally",
    text: "Your request is matched with a roofing professional who works in your area — someone who can actually visit your home and inspect your roof in person.",
  },
  {
    title: "Free inspection, then you decide",
    text: "The local roofer contacts you to schedule a free inspection and gives you a written estimate. The estimate is free and non-binding.",
  },
];

export default function ServiceAreasPage() {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Service Areas" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Service Areas
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Nationwide coverage — without fake local offices
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            PeakGuard Roofing connects homeowners across the United States
            with experienced local roofing professionals. We do not claim a
            physical office in any city or state — your project is handled by
            a roofer who works in your area.
          </p>
        </div>
      </section>

      {/* How coverage works */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              How Coverage Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Three steps from request to roofer
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-mist p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Honest coverage explanation */}
      <section className="bg-mist py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            How our state pages work
          </h2>
          <p className="mt-4 leading-relaxed text-slate-700">
            Many roofing websites list dozens of cities and claim a local
            office in each one. PeakGuard does not do that, because it would
            not be true. We are a nationwide referral service: the roofing
            professional who visits your home is local to your area, but
            PeakGuard itself does not operate a branch office in your town.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            Each state page below describes what a roof faces in that state —
            hail, hurricanes, snow, ice dams, heat, or humidity — and the
            metros around which local roofing professionals work. A state
            page is added only for states the referral network actually
            covers; it is never a claim of an office in that state.
          </p>
          <p className="mt-6 leading-relaxed text-slate-700">
            Browse the 31 states below — or{" "}
            <Link href="/map" className="font-bold text-orange hover:text-orange-dark">
              see them all on the map
            </Link>
            . The remaining 19 states are being added gradually.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            That also means we will never promise a roofer in your exact
            neighbourhood before we have checked. If no local roofing
            professional covers your area, we will tell you so rather than
            send someone from hours away and call it local.
          </p>
        </div>
      </section>

      {/* Browse by state */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            Roofing help by state
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
            Pick your state for local roofing notes, the metros we help
            around, and the services available there.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STATE_PAGES.map((s) => (
              <Link
                key={s.slug}
                href={`/service-areas/${s.slug}`}
                className="group rounded-2xl border border-slate-200 bg-mist p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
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
        </div>
      </section>

      {/* How to check coverage for your ZIP */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            How to check coverage for your ZIP code
          </h2>
          <p className="mt-4 leading-relaxed text-slate-700">
            The fastest way to find out whether a local roofing professional
            covers your area is to call us for a free estimate. Have your
            property ZIP code ready — that is the piece of information that
            decides the match.
          </p>
          <ol className="mt-6 space-y-4">
            {[
              "Call us and tell us your ZIP code, property type, and the service you need.",
              "Add a short description of the problem — a leak, missing shingles, storm damage, or a roof that is simply old.",
              "A local roofing professional who covers your area will schedule the free inspection with you.",
              "If no local professional covers your ZIP code, you will not be left guessing — you will hear that plainly instead of being matched with someone far away.",
            ].map((t, i) => (
              <li key={t} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange text-base font-bold text-white">
                  {i + 1}
                </span>
                <span className="leading-relaxed text-slate-700">{t}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center">
            <a
              href={phoneHref}
              className="inline-block rounded-full bg-orange px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-orange-dark"
            >
              Check Coverage — Call Now
            </a>
          </p>
          <p className="mt-4 text-center text-sm text-slate-500">
            Prefer to talk first? See the{" "}
            <Link href="/contact" className="font-bold text-orange hover:text-orange-dark">
              contact page
            </Link>{" "}
            for phone and email.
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
