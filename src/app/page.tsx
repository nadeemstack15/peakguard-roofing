import Image from "next/image";
import Link from "next/link";
import { EstimateForm } from "@/components/EstimateForm";
import { Faq } from "@/components/Faq";
import { ServiceCard } from "@/components/ServiceCard";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { SERVICES, getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "PeakGuard Roofing | Reliable Roofing Solutions for Your Home",
  description:
    "Roof replacement, repair, installation, inspection, and storm damage restoration from experienced local roofing professionals across the United States. Free, no-obligation estimates.",
  path: "/",
});

const FEATURED_SLUGS = [
  "roof-replacement",
  "roof-repair",
  "roof-installation",
  "roof-inspection",
  "storm-damage-roof-repair",
  "metal-roofing",
];

const HOME_FAQS = [
  {
    question: "How much does a new roof cost?",
    answer:
      "It depends on the size and pitch of your roof, the material you choose, and the condition of the deck underneath. There is no honest flat price for a roof — that is why every PeakGuard estimate starts with a free inspection and a written quote that lists materials, labor, tear-off, and disposal.",
  },
  {
    question: "How long does a roof replacement take?",
    answer:
      "Most single-family homes take one to three days, depending on roof size, pitch, weather, and material. Your roofer will give you a schedule before work starts and keep you updated while it runs.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. Inspections and estimates are free and carry no obligation. You receive a clear, written estimate and can decide in your own time — there is no pressure to commit on the spot.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "PeakGuard Roofing is a nationwide referral service: we connect homeowners across the United States with experienced local roofing professionals. We do not claim a physical office in every state — your project is handled by a roofer who works in your area. See our Service Areas page for how coverage works.",
  },
  {
    question: "What happens if it rains during my roofing project?",
    answer:
      "Roofers watch the forecast and plan around it. If rain arrives mid-job, the exposed roof is covered and sealed the same day. Work resumes when conditions are safe and dry enough for a proper installation.",
  },
  {
    question: "Do I need to be home while the work is done?",
    answer:
      "No — most homeowners are not home during the work itself. Your roofer will agree on access, parking, and a final walkthrough with you in advance, so you can inspect the finished roof together.",
  },
];

const GALLERY = [
  { src: "/images/gallery-shingles.jpg", alt: "Close-up of black textured asphalt roof shingles", caption: "Asphalt shingle roof" },
  { src: "/images/gallery-slate.jpg", alt: "Slate rooftop with green-shuttered dormers", caption: "Slate-style roof" },
  { src: "/images/gallery-dusk.jpg", alt: "Modern suburban home with a dark roof at dusk", caption: "Home with dark roof at dusk" },
  { src: "/images/roof-installation.jpg", alt: "Roofer installing shingles on a new roof", caption: "New shingle installation" },
  { src: "/images/metal-roofing.jpg", alt: "Workers installing metal roof panels", caption: "Metal roof panels" },
  { src: "/images/residential.jpg", alt: "Suburban home with a shingled roof in sunlight", caption: "Suburban home, shingle roof" },
];

export default function HomePage() {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  const featured = FEATURED_SLUGS.map((s) => getService(s)!).filter(Boolean);

  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Roofers working on a residential roof against a blue sky"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:py-32">
          <div className="max-w-2xl animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full bg-orange px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              Nationwide roofing — local professionals
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl">
              Reliable <span className="text-orange">Roofing</span> Solutions
              for Your Home
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-200">
              From a small leak to a full replacement, PeakGuard Roofing
              connects you with experienced local roofing professionals who
              inspect your roof, explain your options plainly, and do the work
              properly — with a free, no-obligation estimate up front.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
            <p className="mt-6 text-sm font-medium text-slate-300">
              Free inspections · No-obligation estimates · Local roofing
              professionals
            </p>
          </div>
        </div>
      </section>

      {/* 2. TRUST HIGHLIGHTS */}
      <section className="border-b border-slate-100 bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Free Roof Inspections", text: "A thorough look at your roof's real condition — before you spend anything." },
            { title: "No-Obligation Estimates", text: "A clear, written estimate. Decide in your own time, with no pressure." },
            { title: "Experienced Local Roofers", text: "Your project is handled by roofing professionals who work in your area." },
            { title: "All Roof Types Covered", text: "Shingles, metal, tile, and flat systems — residential and commercial." },
          ].map((h) => (
            <div key={h.title} className="flex gap-3">
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange/10 text-xl font-bold text-orange">
                ✓
              </span>
              <div>
                <h2 className="font-bold text-navy">{h.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{h.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="bg-mist py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Services We Offer
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Roofing services for every home
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Whether it is a repair, a replacement, or damage after a storm,
              there is a local roofing professional ready to help.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-block rounded-full bg-navy px-7 py-3 text-base font-bold text-white transition hover:bg-navy-light"
            >
              View All Roofing Services
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/about.jpg"
              alt="Two roofing workers repairing a rooftop under a clear sky"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Roofing help, the straightforward way
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              A roof is too important for guesswork. PeakGuard Roofing keeps
              the process simple and honest: inspect first, explain plainly,
              and do the work properly.
            </p>
            <ul className="mt-8 space-y-5">
              {[
                { title: "Free inspections & estimates", text: "Know the real condition of your roof — and the real price — before you commit." },
                { title: "Local roofing professionals", text: "Your project is handled by roofers who work in your area and know local conditions." },
                { title: "Clear, written estimates", text: "Scope, materials, and price in writing. No surprise line items after work begins." },
                { title: "All roof types & materials", text: "Asphalt shingles, metal, tile, slate, and flat commercial systems." },
                { title: "Fast help when it matters", text: "Emergency tarping and storm damage response to stop water getting in." },
              ].map((r) => (
                <li key={r.title} className="flex gap-3">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange text-base font-bold text-white">
                    ✓
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">{r.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-block font-bold text-orange hover:text-orange-dark"
            >
              Learn more about PeakGuard Roofing →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PROJECT GALLERY */}
      <section className="bg-mist py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid overflow-hidden rounded-2xl bg-navy shadow-xl lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
                Our Work
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Completed Projects
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                A look at the kinds of roofing work our local professionals
                handle every day — shingle, metal, slate, and flat roofs on
                homes and businesses across the country.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Photos are generic illustrations of roofing work, not photos
                of specific PeakGuard jobs.
              </p>
              <Link
                href="/get-a-free-estimate"
                className="mt-6 inline-block w-fit rounded-full bg-orange px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-dark"
              >
                Start Your Project
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-1 bg-navy sm:grid-cols-3">
              {GALLERY.map((g) => (
                <figure key={g.src} className="group relative aspect-square overflow-hidden">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent px-3 pb-2 pt-8 text-xs font-semibold text-white">
                    {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR PROCESS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Our Process
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Four steps to a better roof
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Request your free estimate", text: "Call or fill out the form — it takes about two minutes." },
              { title: "Free roof inspection", text: "A local roofer inspects your roof, measures it, and finds the real problem." },
              { title: "Written estimate", text: "You get a clear scope, materials, and price — in writing, with no pressure." },
              { title: "Work & walkthrough", text: "The work is completed, the site is cleaned, and you inspect the finished roof together." },
            ].map((step, i) => (
              <li key={step.title} className="relative rounded-2xl border border-slate-200 bg-mist p-6">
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

      {/* 7. ROOF INSPECTION CTA + COMPACT FORM */}
      <section className="bg-mist py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Free Roof Inspection
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Not sure what your roof needs? Get it inspected — free.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              A free inspection tells you the truth about your roof: what is
              fine, what needs attention, and what can wait. Fill out the
              form and a local roofing professional will contact you to
              schedule it.
            </p>
            <ul className="mt-6 space-y-3">
              {["No cost, no obligation", "Written findings after the inspection", "Honest repair-vs-replace advice"].map((t) => (
                <li key={t} className="flex items-center gap-2 font-medium text-navy">
                  <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-orange text-sm font-bold text-white">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-500">
              Prefer to talk? Call{" "}
              <a href={phoneHref} className="font-bold text-orange hover:text-orange-dark">
                {phoneDisplay}
              </a>
            </p>
          </div>
          <div className="rounded-2xl bg-orange p-6 shadow-xl sm:p-8">
            <h3 className="font-display text-2xl font-extrabold text-white">
              Free Roof Inspection Request
            </h3>
            <p className="mt-1 text-sm text-white/85">
              Tell us where to reach you — we will take it from there.
            </p>
            <div className="mt-5 rounded-xl bg-white p-5 sm:p-6">
              <EstimateForm variant="compact" defaultService="Roof Inspection" />
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              FAQ
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-8">
            <Faq faqs={HOME_FAQS} idPrefix="home-faq" />
          </div>
          <p className="mt-6 text-center">
            <Link href="/faq" className="font-bold text-orange hover:text-orange-dark">
              See all frequently asked questions →
            </Link>
          </p>
        </div>
      </section>

      {/* 9. FINAL CONVERSION */}
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Your roof protects everything under it.{" "}
            <span className="text-orange">Take care of it today.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-300">
            Get a free, no-obligation estimate from a local roofing
            professional — or call now and talk through your project with a
            real person.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/get-a-free-estimate"
              className="rounded-full bg-orange px-8 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-orange-dark"
            >
              Get a Free Roofing Estimate
            </Link>
            <a
              href={phoneHref}
              className="rounded-full border-2 border-white px-8 py-3.5 text-base font-bold text-white transition hover:bg-white hover:text-navy"
            >
              Call Now: {phoneDisplay}
            </a>
          </div>
          <p className="mt-5 text-sm text-slate-400">
            Free inspections · No-obligation estimates · {activePhoneDisplay()}
          </p>
        </div>
      </section>
    </>
  );
}
