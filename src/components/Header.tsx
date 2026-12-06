"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { ThemeToggle, THEME_STORAGE_KEY, type Theme } from "./ThemeToggle";
import { activePhoneDisplay, activePhoneHref, siteConfig } from "@/config/site";
import { getRoutedServices } from "@/data/services";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const pathname = usePathname();
  const phoneDisplay = activePhoneDisplay();
  const phoneHref = activePhoneHref();
  const services = getRoutedServices();

  // Sync with the class the boot script in layout.tsx set before paint
  // (saved choice, or the system preference on first visit).
  useEffect(() => {
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private browsing etc. — theme still applies for this visit.
    }
  }

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Announcement bar */}
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-center text-xs sm:justify-between sm:text-sm">
          <p className="font-medium">
            Free roof inspections &amp; estimates — no obligation
          </p>
          <p className="flex items-center gap-3">
            <span className="hidden sm:inline">{siteConfig.hoursDisplay}</span>
            <a href={phoneHref} className="font-bold text-white underline-offset-2 hover:underline">
              Call {phoneDisplay}
            </a>
          </p>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="bg-white" aria-label="Main navigation">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <span className="logo-plate">
            <Logo />
          </span>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-6 lg:flex">
            <li>
              <Link
                href="/"
                className={`text-sm font-semibold ${pathname === "/" ? "text-orange" : "text-ink hover:text-orange"}`}
                aria-current={pathname === "/" ? "page" : undefined}
              >
                Home
              </Link>
            </li>
            {/* Services dropdown */}
            <li className="relative">
              <button
                type="button"
                className={`flex items-center gap-1 text-sm font-semibold ${pathname.startsWith("/services") || pathname === "/residential-roofing" || pathname === "/commercial-roofing" ? "text-orange" : "text-ink hover:text-orange"}`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
                onBlur={(e) => {
                  if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                    setServicesOpen(false);
                  }
                }}
              >
                Services
                <span aria-hidden="true" className={`inline-block transition-transform ${servicesOpen ? "rotate-180" : ""}`}>▾</span>
              </button>
              {servicesOpen && (
                <ul className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={s.route!}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-mist hover:text-orange"
                        onClick={() => setServicesOpen(false)}
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                  <li className="border-t border-slate-100 pt-1">
                    <Link
                      href="/services"
                      className="block rounded-lg px-3 py-2 text-sm font-bold text-navy hover:bg-mist hover:text-orange"
                      onClick={() => setServicesOpen(false)}
                    >
                      View all services →
                    </Link>
                  </li>
                </ul>
              )}
            </li>
            {NAV_LINKS.slice(1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-semibold ${pathname === link.href ? "text-orange" : "text-ink hover:text-orange"}`}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a
              href={phoneHref}
              className="flex items-center gap-2 rounded-full border-2 border-navy px-4 py-2 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
            >
              <span aria-hidden="true">☎</span> {phoneDisplay}
            </a>
            <Link
              href="/get-a-free-estimate"
              className="rounded-full bg-orange px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-orange-dark"
            >
              Get a Free Estimate
            </Link>
          </div>

          {/* Mobile: theme toggle + menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <button
              type="button"
              className="rounded-lg p-2 text-navy hover:bg-mist"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span aria-hidden="true" className="block text-2xl leading-none">
                {menuOpen ? "✕" : "☰"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-menu" className="border-t border-slate-100 bg-white px-4 pb-5 pt-2 lg:hidden">
            <ul className="space-y-1">
              <li>
                <Link href="/" className="block rounded-lg px-3 py-2.5 font-semibold text-ink hover:bg-mist" onClick={() => setMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <span className="block px-3 pb-1 pt-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Services
                </span>
                <ul className="space-y-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={s.route!} className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-mist" onClick={() => setMenuOpen(false)}>
                        {s.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/services" className="block rounded-lg px-3 py-2 text-sm font-bold text-navy hover:bg-mist" onClick={() => setMenuOpen(false)}>
                      View all services →
                    </Link>
                  </li>
                </ul>
              </li>
              {NAV_LINKS.slice(1).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block rounded-lg px-3 py-2.5 font-semibold text-ink hover:bg-mist" onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2">
              <a href={phoneHref} className="rounded-full border-2 border-navy px-4 py-2.5 text-center text-sm font-bold text-navy">
                Call {phoneDisplay}
              </a>
              <Link href="/get-a-free-estimate" className="rounded-full bg-orange px-4 py-2.5 text-center text-sm font-bold text-white" onClick={() => setMenuOpen(false)}>
                Get a Free Estimate
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
