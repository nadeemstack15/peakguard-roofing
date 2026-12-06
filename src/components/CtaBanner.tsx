import Link from "next/link";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";

/** Navy CTA banner used at the bottom of inner pages and service pages. */
export function CtaBanner({
  title = "Ready to fix your roof?",
  text = "Get a free, no-obligation estimate from a local roofing professional — or call now to talk through your project.",
}: {
  title?: string;
  text?: string;
}) {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  return (
    <section className="bg-navy py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center">
        <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-300">{text}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/get-a-free-estimate"
            className="rounded-full bg-orange px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-orange-dark"
          >
            Get a Free Roofing Estimate
          </Link>
          <a
            href={phoneHref}
            className="rounded-full border-2 border-white px-7 py-3.5 text-base font-bold text-white transition hover:bg-white hover:text-navy"
          >
            Call Now: {phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
