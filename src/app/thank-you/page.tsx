import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Thank You | PeakGuard Roofing",
    description:
      "Thank you — your free roofing estimate request was received. A local roofing professional will contact you to schedule your free inspection.",
    path: "/thank-you",
  }),
  robots: { index: false },
};

const NEXT_STEPS = [
  {
    title: "A local roofing professional will contact you",
    text: "Your request is matched with a roofing professional who works in your area. They will call or email you to agree a time for the free inspection — usually within one business day.",
  },
  {
    title: "Free inspection of your roof",
    text: "The roofer inspects your roof, measures it, and finds the real cause of the problem — not just the stain on your ceiling.",
  },
  {
    title: "You receive a written estimate",
    text: "After the inspection you get a clear, written estimate with the scope, materials, and price. It is free and non-binding, and you decide in your own time.",
  },
];

export default function ThankYouPage() {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();

  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Thank You" }]} />
        </div>
      </div>

      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <span
            aria-hidden="true"
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange text-3xl font-extrabold text-white"
          >
            ✓
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Thank you — your request was received
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            Your free roofing estimate request has been received. A local
            roofing professional will contact you to schedule your free
            inspection.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            What happens next
          </h2>
          <ol className="mt-8 space-y-5">
            {NEXT_STEPS.map((step, i) => (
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

          <div className="mt-10 rounded-2xl bg-navy p-6 text-center text-white sm:p-8">
            <h2 className="font-display text-2xl font-extrabold">
              Urgent roof problem? Do not wait for a callback.
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-300">
              If water is coming into your home right now, call us directly —
              a roofer can arrange emergency tarping to stop further water
              entry while the permanent repair is planned.
            </p>
            <a
              href={phoneHref}
              className="mt-5 inline-block rounded-full bg-orange px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-orange-dark"
            >
              Call Now: {phoneDisplay}
            </a>
          </div>

          <p className="mt-8 text-center">
            <Link href="/" className="font-bold text-orange hover:text-orange-dark">
              ← Back to the PeakGuard Roofing home page
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
