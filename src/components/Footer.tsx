import Link from "next/link";
import { LogoFooter } from "./Logo";
import { activePhoneDisplay, activePhoneHref, siteConfig } from "@/config/site";
import { SERVICES } from "@/data/services";

export function Footer() {
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  const routed = SERVICES.filter((s) => s.route !== null);

  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <LogoFooter />
            <p className="mt-4 text-sm leading-relaxed">
              {siteConfig.brandName} connects homeowners across the United
              States with experienced local roofing professionals for
              replacement, repair, installation, inspection, and storm damage
              restoration.
            </p>
            <p className="mt-4 text-sm">
              <a href={phoneHref} className="text-lg font-bold text-white hover:text-orange">
                {phoneDisplay}
              </a>
              <br />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-orange">
                {siteConfig.email}
              </a>
              <br />
              <span className="text-slate-400">{siteConfig.hoursDisplay}</span>
            </p>
          </div>

          {/* Services */}
          <nav aria-label="Footer services">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Roofing Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {routed.map((s) => (
                <li key={s.slug}>
                  <Link href={s.route!} className="hover:text-orange">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="font-semibold text-white hover:text-orange">
                  View all services →
                </Link>
              </li>
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Footer company">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-orange">About Us</Link></li>
              <li><Link href="/service-areas" className="hover:text-orange">Service Areas</Link></li>
              <li><Link href="/faq" className="hover:text-orange">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-orange">Contact</Link></li>
              <li><Link href="/get-a-free-estimate" className="hover:text-orange">Get a Free Estimate</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-orange">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-orange">Terms &amp; Conditions</Link></li>
            </ul>
          </nav>

          {/* Estimate CTA */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Free Roofing Estimate
            </h3>
            <p className="mt-4 text-sm leading-relaxed">
              Tell us about your roof and get a free, no-obligation estimate
              from a local roofing professional.
            </p>
            <Link
              href="/get-a-free-estimate"
              className="mt-4 inline-block rounded-full bg-orange px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-orange-dark"
            >
              Get a Free Estimate
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              PeakGuard Roofing is a nationwide roofing referral service. We
              connect homeowners with local roofing professionals; we do not
              claim a physical office in every state.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>© {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.</p>
          <p>
            <Link href="/privacy-policy" className="hover:text-orange">Privacy Policy</Link>
            {" · "}
            <Link href="/terms-and-conditions" className="hover:text-orange">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
