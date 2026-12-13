import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";
import { getService } from "@/data/services";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";
import { Breadcrumbs } from "./Breadcrumbs";
import { CtaBanner } from "./CtaBanner";
import { Faq } from "./Faq";
import { ServiceCard } from "./ServiceCard";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

/**
 * Reusable service page template. Every routed service page renders this
 * component with its service entry from src/data/services.ts.
 */
export function ServicePage({ service }: { service: Service }) {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  const related = service.relatedSlugs
    .map((slug) => getService(slug))
    .filter((s): s is Service => Boolean(s));
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.name },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbJsonLd(
              crumbs.map((c) => ({
                name: c.label,
                path: c.href ?? service.route ?? "/services",
              })),
            ),
            faqJsonLd(service.faqs),
            serviceJsonLd({
              name: service.name,
              description: service.tagline,
              route: service.route ?? "/services",
            }),
          ]),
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
              {service.category}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              {service.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{service.tagline}</p>
            <p className="mt-4 leading-relaxed text-slate-300">{service.intro[0]}</p>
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
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
            <Image
              src={service.heroImage}
              alt={service.heroImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Intro — second paragraph */}
      {service.intro[1] && (
        <section className="bg-white py-12">
          <div className="mx-auto max-w-3xl px-4">
            <p className="text-lg leading-relaxed text-slate-700">{service.intro[1]}</p>
          </div>
        </section>
      )}

      {/* Keyword content sections */}
      {service.sections && service.sections.length > 0 && (
        <section className="bg-white pb-14">
          <div className="mx-auto max-w-3xl px-4">
            {service.sections.map((sec) => (
              <div key={sec.heading} className="mt-10 first:mt-0">
                <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)} className="mt-4 leading-relaxed text-slate-700">
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className="bg-mist py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center font-display text-3xl font-extrabold text-navy">
            Why homeowners choose {service.shortName.toLowerCase()} with PeakGuard
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((b) => (
              <article key={b.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-orange/10 text-xl font-bold text-orange">
                  ✓
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.text}</p>
              </article>
            ))}
            <article className="flex flex-col justify-center rounded-2xl bg-navy p-6 text-white shadow-sm">
              <h3 className="text-lg font-bold">Free, no-obligation estimate</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every {service.name.toLowerCase()} job starts with a free
                inspection and a written estimate — so you can decide with
                facts, not pressure.
              </p>
              <Link
                href="/get-a-free-estimate"
                className="mt-4 inline-block rounded-full bg-orange px-5 py-2.5 text-center text-sm font-bold text-white transition hover:bg-orange-dark"
              >
                Get a Free Estimate
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-navy py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center font-display text-3xl font-extrabold text-white">
            How {service.name.toLowerCase()} works
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center font-display text-3xl font-extrabold text-navy">
            {service.name} — frequently asked questions
          </h2>
          <div className="mt-8">
            <Faq faqs={service.faqs} idPrefix={`faq-${service.slug}`} />
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="bg-mist py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            Related roofing services
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title={`Need ${service.name.toLowerCase()}? Start with a free estimate.`}
        text="Tell us about your roof and a local roofing professional will inspect it and give you a clear, written estimate — free and with no obligation."
      />
    </>
  );
}
