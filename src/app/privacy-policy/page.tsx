import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | PeakGuard Roofing",
  description:
    "How PeakGuard Roofing collects, uses, and protects the information you share when you request a free roofing estimate. We do not sell your personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Legal
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            This policy explains what information PeakGuard Roofing collects
            when you use this website, how it is used, and the choices you
            have. Last updated: December 2026.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-10 px-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              What information we collect
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              When you request a free roofing estimate through the form on
              this site, we collect the information you enter: your name,
              phone number, email address, property ZIP code, property type,
              the roofing service you need, your preferred contact method, and
              any project details you choose to describe. If you contact us by
              phone or email instead, we receive the information you share in
              that message or call.
            </p>
            <p className="mt-3 leading-relaxed text-slate-700">
              We also receive basic technical information automatically when
              you visit the site, such as the pages you view and the general
              type of device and browser you use. This is used only in
              aggregate to understand how the site is used and to keep it
              working properly.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              How your information is used
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              The information you provide in the estimate form is used only to
              arrange your estimate and connect you with a local roofing
              professional who works in your area. That means: matching your
              request (including your ZIP code and the service you need) to a
              local roofer, passing along the contact details and project
              description they need to reach you and prepare for the
              inspection, and following up about your estimate request.
            </p>
            <p className="mt-3 leading-relaxed text-slate-700">
              We do not use your information for any other purpose, and we do
              not send marketing messages unless you have asked to receive
              them.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              We do not sell your personal information
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              PeakGuard Roofing does not sell your personal information to
              anyone. Your details are shared only with the local roofing
              professional matched to your estimate request, so they can
              contact you and carry out the inspection — and only to the
              extent needed for that purpose. We do not share your information
              with data brokers, advertisers, or other third parties for their
              own marketing.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Cookies and analytics
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              This site may use cookies and analytics to understand how
              visitors use the site and to measure which pages and forms are
              working well. Google Analytics 4 and Google Tag Manager load
              only if their IDs are configured — currently no analytics ID is
              set, so no analytics or tracking snippet is loaded. If analytics
              are enabled in the future, they will collect only aggregated,
              non-identifying usage data, and you can block cookies through
              your browser settings.
            </p>
            <p className="mt-3 leading-relaxed text-slate-700">
              The estimate form also captures standard marketing attribution
              information from the page address (such as UTM parameters and
              the page you arrived from) so we can understand which channels
              bring estimate requests. This information is tied to your
              estimate request and is not sold or shared.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              How long we keep your information
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Estimate request information is kept only as long as needed to
              arrange your estimate and follow up on it, and to meet any
              legal or record-keeping obligations that apply. After that it
              is deleted or anonymised.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Your choices and rights
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              You can ask us what personal information we hold about you, ask
              for a correction, or ask for your information to be deleted, by
              contacting us at the email address below. You can also ask us
              not to contact you again about an estimate request. We will
              respond to reasonable requests as promptly as we can. Providing
              your information through the estimate form is voluntary — but
              without a phone number or email address, a local roofer cannot
              contact you to schedule the inspection.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Children&apos;s privacy
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              This site is intended for adults. We do not knowingly collect
              personal information from children under 13. If you believe a
              child has provided information through this site, please contact
              us and we will delete it.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Changes to this policy
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              If this policy changes, the updated version will be posted on
              this page with a new last-updated date. Continued use of the
              site after a change means you accept the updated policy.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-mist p-6">
            <h2 className="font-display text-2xl font-extrabold text-navy">
              Privacy questions?
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Email us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-bold text-orange hover:text-orange-dark"
              >
                {siteConfig.email}
              </a>{" "}
              with any question about this policy or about your personal
              information. You can also read our{" "}
              <Link href="/terms-and-conditions" className="font-bold text-orange hover:text-orange-dark">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready for a free roofing estimate?"
        text="Your information is used only to arrange your estimate and connect you with a local roofing professional."
      />
    </>
  );
}
