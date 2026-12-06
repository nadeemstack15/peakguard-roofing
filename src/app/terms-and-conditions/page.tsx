import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions | PeakGuard Roofing",
  description:
    "Terms and conditions for using the PeakGuard Roofing website: a free, non-binding referral and lead-generation service connecting homeowners with local roofing professionals.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Legal
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            These terms govern your use of the PeakGuard Roofing website.
            Please read them carefully. Last updated: December 2026.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-10 px-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              1. What this site is
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              PeakGuard Roofing is a referral and lead-generation service. We
              connect homeowners across the United States with experienced
              local roofing professionals who can inspect a roof and carry out
              roofing work. We do not perform roofing work ourselves, we do
              not employ the roofing professionals, and we do not claim a
              physical office in any city or state.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              2. Free, non-binding estimates
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Inspections and estimates arranged through this site are free
              and non-binding. Requesting an estimate does not commit you to
              any work, and you are under no obligation to accept any estimate
              you receive. Likewise, submitting a request does not guarantee
              that a roofing professional will be available in your area, or
              that any particular scope of work will be offered.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              3. No guarantee of pricing or timing
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Any prices, cost ranges, or timeframes mentioned on this site
              are general guidance only. The final scope, price, materials,
              and schedule for your project come from the local roofing
              professional who inspects your roof, and are agreed between you
              and that professional. We make no guarantee about a specific
              price, start date, completion date, or outcome for any project.
            </p>
            <p className="mt-3 leading-relaxed text-slate-700">
              The same applies to insurance matters. Nothing on this site is
              a promise that storm or hail damage will be covered by your
              homeowner&apos;s insurance — coverage is decided by your
              insurer under the terms of your policy.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              4. Your use of this site
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              You agree to use this site lawfully and to provide accurate
              information when you request an estimate — in particular a
              working phone number or email address and the correct ZIP code
              for the property. You agree not to submit false requests, not
              to impersonate anyone, and not to use the site in a way that
              interferes with its operation or with other visitors&apos;
              use of it. We may decline or disregard requests that appear
              abusive, fraudulent, or automated.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              5. Information on this site
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              The content on this site — service descriptions, guides, and
              answers to common questions — is general information about
              roofing. It is not professional advice for your specific roof,
              and it does not replace an in-person inspection by a roofing
              professional. Roofing conditions vary by home, climate, and
              local building codes; what is right for one roof may not be
              right for another.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              6. Content ownership
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              The text, design, and branding of this site belong to PeakGuard
              Roofing or its licensors and are protected by applicable
              intellectual property law. You may view and print pages for your
              own personal use. You may not reproduce, republish, or
              distribute the site&apos;s content for commercial purposes
              without our written permission. Photographs on this site are
              used under licence or from public sources; credits are listed in
              the site&apos;s image credits file.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              7. Third-party links and services
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              This site may link to third-party websites or services, and
              roofing work itself is carried out by independent local roofing
              professionals — not by PeakGuard Roofing. We are not responsible
              for the content, policies, or practices of third parties, or for
              the work, pricing, or conduct of any roofing professional you
              engage. Any agreement for roofing work is between you and that
              professional.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              8. Limitation of liability
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              This site and its content are provided &ldquo;as is&rdquo;,
              without warranties of any kind, express or implied. To the
              fullest extent permitted by law, PeakGuard Roofing is not liable
              for any loss or damage arising from your use of this site, from
              any estimate or information provided through it, or from any
              roofing work carried out by an independent roofing professional
              — including delays, defects, or costs connected with that work.
              Nothing in these terms limits liability that cannot be limited
              by law.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              9. Changes to these terms
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              We may update these terms from time to time. The updated version
              will be posted on this page with a new last-updated date, and
              your continued use of the site after a change means you accept
              the updated terms. If you do not agree with these terms, please
              do not use this site.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-mist p-6">
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Questions about these terms?
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Email us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-bold text-orange hover:text-orange-dark"
              >
                {siteConfig.email}
              </a>
              . You can also read our{" "}
              <Link href="/privacy-policy" className="font-bold text-orange hover:text-orange-dark">
                Privacy Policy
              </Link>
              , which explains how we handle the information you share with us.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready for a free roofing estimate?"
        text="Request a free, no-obligation inspection from a local roofing professional — or call now to talk through your project."
      />
    </>
  );
}
