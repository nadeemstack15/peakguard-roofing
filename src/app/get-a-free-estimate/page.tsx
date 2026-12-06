import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EstimateForm } from "@/components/EstimateForm";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get a Free Roofing Estimate | PeakGuard Roofing",
  description:
    "Request a free, no-obligation roofing estimate from an experienced local roofing professional. Free inspection, written estimate, and you decide in your own time.",
  path: "/get-a-free-estimate",
});

const NEXT_STEPS = [
  {
    title: "Free inspection",
    text: "A local roofing professional contacts you to schedule a free inspection of your roof — at a time that suits you.",
  },
  {
    title: "Written estimate",
    text: "After the inspection you receive a clear, written estimate: the scope of the work, the materials, and the price. No surprise line items later.",
  },
  {
    title: "You decide",
    text: "The estimate is free and non-binding. Take your time, compare it, ask questions — and only go ahead when you are ready.",
  },
];

export default function GetAFreeEstimatePage() {
  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Get a Free Estimate" }]}
          />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Free &amp; No Obligation
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Get a Free Roofing Estimate
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            Tell us about your roof and a local roofing professional will
            inspect it and give you a clear, written estimate — free, with no
            obligation and no pressure.
          </p>
        </div>
      </section>

      {/* Form + what happens next */}
      <section className="bg-mist py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="h-fit rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Request your free estimate
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              It takes about two minutes. Your information is used only to
              arrange your estimate — see our{" "}
              <Link href="/privacy-policy" className="font-bold text-orange hover:text-orange-dark">
                privacy policy
              </Link>
              .
            </p>
            <div className="mt-6">
              <EstimateForm variant="full" />
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              What happens next
            </h2>
            <ol className="mt-6 space-y-5">
              {NEXT_STEPS.map((step, i) => (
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

            <div className="mt-6 rounded-2xl bg-navy p-6 text-white">
              <h3 className="font-display text-xl font-extrabold">
                Prefer to talk instead?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Call and describe your roof problem. We will help you work out
                the next step — or take your estimate request by phone.
              </p>
              <a
                href={activePhoneHref()}
                className="mt-4 inline-block rounded-full bg-orange px-6 py-3 text-base font-bold text-white transition hover:bg-orange-dark"
              >
                Call Now: {activePhoneDisplay()}
              </a>
            </div>

            <ul className="mt-6 space-y-3">
              {[
                "Free inspection — no cost, no obligation",
                "Written estimate with scope, materials, and price",
                "Local roofing professionals who work in your area",
                "All roof types: shingles, metal, tile, and flat systems",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 font-medium text-navy">
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange text-sm font-bold text-white">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
