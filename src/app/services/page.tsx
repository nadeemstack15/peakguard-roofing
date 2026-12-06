import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { ServiceCard } from "@/components/ServiceCard";
import { SERVICES, getService, type Service } from "@/data/services";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing Services",
  description:
    "Roof replacement, repair, installation, inspection, storm and hail damage repair, metal and asphalt shingle roofing, and more — from experienced local roofing professionals across the United States. Free estimates.",
  path: "/services",
});

const CATEGORY_ORDER: Service["category"][] = [
  "Replacement & Installation",
  "Repair",
  "Storm & Damage",
  "Materials",
  "Property Type",
];

const HUB_ONLY_SLUGS = [
  "wind-damage-roof-repair",
  "asphalt-shingle-roofing",
  "emergency-roof-repair",
] as const;

function HubServiceSection({ service }: { service: Service }) {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  return (
    <section id={service.slug} className="scroll-mt-24 border-t border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
          {service.category}
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
          {service.name}
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600">
          {service.tagline}
        </p>
        <div className="mt-6 max-w-3xl space-y-4">
          {service.intro.map((p) => (
            <p key={p.slice(0, 40)} className="leading-relaxed text-slate-700">
              {p}
            </p>
          ))}
        </div>

        <h3 className="mt-10 font-display text-2xl font-extrabold text-navy">
          Why homeowners choose {service.shortName.toLowerCase()} with PeakGuard
        </h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {service.benefits.map((b) => (
            <article
              key={b.title}
              className="rounded-2xl border border-slate-200 bg-mist p-6 shadow-sm"
            >
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-orange/10 text-xl font-bold text-orange">
                ✓
              </span>
              <h4 className="mt-4 text-lg font-bold text-navy">{b.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.text}</p>
            </article>
          ))}
        </div>

        <h3 className="mt-12 font-display text-2xl font-extrabold text-navy">
          How {service.name.toLowerCase()} works
        </h3>
        <ol className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, i) => (
            <li key={step.title} className="rounded-2xl bg-navy p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <h4 className="mt-4 text-lg font-bold text-white">{step.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.text}</p>
            </li>
          ))}
        </ol>

        <h3 className="mt-12 font-display text-2xl font-extrabold text-navy">
          {service.name} — frequently asked questions
        </h3>
        <div className="mx-auto mt-6 max-w-3xl">
          <Faq faqs={service.faqs} idPrefix={`faq-${service.slug}`} />
        </div>

        <div className="mt-8 text-center">
          <a
            href={phoneHref}
            className="inline-block rounded-full bg-orange px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-orange-dark"
          >
            Call Now for {service.shortName}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const hubServices = HUB_ONLY_SLUGS.map((s) => getService(s)!).filter(Boolean);

  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Roofing Services
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Roofing services for every home — and every kind of roof problem
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            PeakGuard Roofing connects homeowners across the United States
            with experienced local roofing professionals. Every service below
            starts the same way: a free inspection and a clear, written
            estimate — no obligation, no pressure.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            From a small leak to a full replacement, from storm damage to a
            brand-new roof on a new build, there is a local professional ready
            to help. Browse the services below, or go straight to a free
            estimate if you already know what you need.
          </p>
        </div>
      </section>

      {/* Category-grouped grid of all 12 services */}
      {CATEGORY_ORDER.map((category, idx) => {
        const services = SERVICES.filter((s) => s.category === category);
        if (services.length === 0) return null;
        return (
          <section key={category} className={idx % 2 === 0 ? "bg-mist py-14" : "bg-white py-14"}>
            <div className="mx-auto max-w-7xl px-4">
              <h2 className="font-display text-3xl font-extrabold text-navy">{category}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Full sections for the three hub-only services */}
      {hubServices.map((s) => (
        <HubServiceSection key={s.slug} service={s} />
      ))}

      <CtaBanner
        title="Not sure which service your roof needs?"
        text="Start with a free inspection. A local roofing professional will look at your roof, explain what it needs, and give you a written estimate — free and with no obligation."
      />
    </>
  );
}
