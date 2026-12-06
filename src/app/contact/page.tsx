import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { EstimateForm } from "@/components/EstimateForm";
import { activePhoneDisplay, activePhoneHref, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact PeakGuard Roofing",
  description:
    "Contact PeakGuard Roofing by phone or email, or request a free roofing estimate. Find our hours and what happens after you get in touch.",
  path: "/contact",
});

const NEXT_STEPS = [
  {
    title: "We receive your request",
    text: "Your form submission or call is received and matched with a roofing professional who works in your area.",
  },
  {
    title: "A local roofer contacts you",
    text: "The local roofing professional calls or emails you to agree a time for the free inspection — usually within one business day.",
  },
  {
    title: "Free inspection and written estimate",
    text: "Your roof is inspected, the findings are explained in plain language, and you receive a written estimate with the scope, materials, and price.",
  },
  {
    title: "You decide",
    text: "The estimate is free and non-binding. Take your time — there is no pressure to commit on the spot.",
  },
];

export default function ContactPage() {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();

  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Contact Us
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Contact PeakGuard Roofing
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            Questions about your roof, or ready for a free inspection? Call,
            email, or use the form below — whichever suits you best.
          </p>
        </div>
      </section>

      {/* Contact details + form */}
      <section className="bg-mist py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Reach us directly
            </h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-wider text-orange">Phone</h3>
                <p className="mt-2">
                  <a
                    href={phoneHref}
                    className="text-xl font-extrabold text-navy hover:text-orange"
                  >
                    {phoneDisplay}
                  </a>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Call to talk through your project or request a free
                  inspection. {siteConfig.emergencyLine} for urgent roof
                  problems such as active water entry.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-wider text-orange">Email</h3>
                <p className="mt-2">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-xl font-extrabold break-all text-navy hover:text-orange"
                  >
                    {siteConfig.email}
                  </a>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Email us with details of your roof and a few photos if you
                  have them — it helps the local roofer prepare for the
                  inspection.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-wider text-orange">Hours</h3>
                <p className="mt-2 text-lg font-bold text-navy">{siteConfig.hoursDisplay}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Messages sent outside these hours are answered on the next
                  business day. If water is coming into your home right now,
                  call — do not wait for an email reply.
                </p>
              </div>
            </div>

            <h2 className="mt-10 font-display text-2xl font-extrabold text-navy">
              What happens after you contact us
            </h2>
            <ol className="mt-5 space-y-4">
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange text-base font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">{step.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="h-fit rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Request a free estimate
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Fill out the form and a local roofing professional will contact
              you to schedule your free inspection.
            </p>
            <div className="mt-6">
              <EstimateForm variant="full" />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Prefer to talk it through?"
        text="Call now and describe your roof problem — a real person will help you work out the next step, free and with no obligation."
      />
    </>
  );
}
