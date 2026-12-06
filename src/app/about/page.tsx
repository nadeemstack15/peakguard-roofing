import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "PeakGuard Roofing is a nationwide roofing referral service connecting homeowners across the United States with experienced local roofing professionals. Learn how it works and what we do — and do not do.",
  path: "/about",
  image: "/images/about.jpg",
});

const VALUES = [
  {
    title: "Honesty first",
    text: "We say what we are: a referral service that connects you with a local roofing professional. We do not invent offices, credentials, reviews, or awards we do not have.",
  },
  {
    title: "Inspect before you spend",
    text: "Every job starts with a free inspection and a written estimate, so you decide with facts — not pressure and not guesswork.",
  },
  {
    title: "Local professionals, not a call centre",
    text: "Your roof is handled by a roofing professional who works in your area and understands local weather, materials, and building conditions.",
  },
  {
    title: "Plain language, always",
    text: "We explain what your roof needs, what it will cost, and what can wait — in words you do not need a contractor's dictionary to follow.",
  },
  {
    title: "No pressure, no obligation",
    text: "Estimates are free and non-binding. You decide in your own time whether to go ahead, and you are never chased for an answer.",
  },
  {
    title: "The work done properly",
    text: "From flashing to ventilation to final cleanup, the roofing professionals we connect you with are expected to do the whole job right — and walk the finished roof with you.",
  },
];

const STEPS = [
  {
    title: "Request a free estimate",
    text: "Call us. It takes about two minutes — your name, contact details, ZIP code, and a short description of what your roof needs.",
  },
  {
    title: "Free inspection",
    text: "A local roofing professional contacts you to schedule a free inspection of your roof, measures it, and finds the real cause of the problem.",
  },
  {
    title: "Written estimate",
    text: "You receive a clear, written estimate listing the scope, materials, and price. There are no surprise line items after work begins.",
  },
  {
    title: "The local pro does the work",
    text: "The roofing professional completes the repair, replacement, or installation, cleans up, and walks the finished roof with you before the job is signed off.",
  },
];

export default function AboutPage() {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              About PeakGuard Roofing
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              A straightforward way to get your roof fixed
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              PeakGuard Roofing connects homeowners across the United States
              with experienced local roofing professionals — for repairs,
              replacements, installations, inspections, and storm damage
              restoration.
            </p>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/about.jpg"
                alt="Two roofing workers repairing a rooftop under a clear sky"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-400">
              Roofing professionals at work. Photo is a generic illustration
              of roofing work, not a photo of a specific PeakGuard job.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What we are */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            What PeakGuard Roofing is
          </h2>
          <p className="mt-4 leading-relaxed text-slate-700">
            PeakGuard Roofing is a nationwide roofing referral service. We are
            not a roofing crew with a yard in your town, and we do not pretend
            to be one. Our job is to connect you with a roofing professional
            who does work in your area — someone who can inspect your roof in
            person, explain what it needs, and carry out the work.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            That model is the honest one for a service that covers the whole
            country. A roof cannot be repaired over the phone or from another
            state. It needs a local roofer on the roof, looking at the
            shingles, the flashing, the deck, and the attic. PeakGuard exists
            to make that connection simple: one request, one free inspection,
            one written estimate.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            We cover the full range of residential and commercial roofing:
            repairs and replacements, new installations, inspections, storm
            and hail damage, metal and asphalt shingle roofing, and emergency
            help when water is coming into your home.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-mist py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              How It Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Inspect, estimate, then the work
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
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

      {/* What we do and do not do */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-mist p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-navy">What we do</h2>
            <ul className="mt-5 space-y-3">
              {[
                "Connect you with an experienced local roofing professional in your area.",
                "Arrange a free roof inspection and a clear, written estimate.",
                "Cover repairs, replacements, installations, inspections, and storm damage.",
                "Explain your options in plain language, including what can wait.",
                "Keep your estimate free and non-binding — you decide in your own time.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-slate-700">
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange text-sm font-bold text-white">
                    ✓
                  </span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-navy p-6 text-white sm:p-8">
            <h2 className="font-display text-2xl font-extrabold">What we do NOT do</h2>
            <ul className="mt-5 space-y-3">
              {[
                "We do not claim offices in cities or states where we have none.",
                "We do not invent a business address, license number, or insurance credentials.",
                "We do not publish reviews, ratings, awards, or testimonials we do not have.",
                "We do not quote a price for your roof without an inspection — there is no honest flat price.",
                "We do not pressure you to commit on the spot or sell you work your roof does not need.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-slate-300">
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-orange">
                    ✕
                  </span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-mist py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Our Values
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              What guides every job
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <article
                key={v.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-orange/10 text-xl font-bold text-orange">
                  ✓
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center">
            <a
              href={phoneHref}
              className="font-bold text-orange hover:text-orange-dark"
            >
              Ready to start? Call {phoneDisplay} →
            </a>
          </p>
        </div>
      </section>

      <CtaBanner
        title="Ready to find out what your roof really needs?"
        text="Request a free inspection and a written estimate from a local roofing professional — no obligation, no pressure."
      />
    </>
  );
}
