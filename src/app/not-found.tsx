import type { Metadata } from "next";
import Link from "next/link";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";

/** 404 pages are noindex and carry their own title/description instead
 *  of inheriting the layout default (which had no OG tags). */
export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for does not exist or has moved. Head back to the PeakGuard Roofing homepage or call us for a free roofing estimate.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  return (
    <section className="bg-mist py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <p className="font-display text-7xl font-extrabold text-orange">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-navy">
          This page is not on the roof
        </h1>
        <p className="mt-4 leading-relaxed text-slate-600">
          The page you are looking for does not exist or has moved. Head back
          to the homepage or call us for a free roofing estimate.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-navy px-7 py-3 text-base font-bold text-white transition hover:bg-navy-light"
          >
            Back to Home
          </Link>
          <a
            href={phoneHref}
            className="rounded-full bg-orange px-7 py-3 text-base font-bold text-white transition hover:bg-orange-dark"
          >
            Call {phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
