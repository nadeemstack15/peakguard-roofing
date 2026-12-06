import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * PeakGuard Roofing logo — original SVG mark drawn for this brand:
 * an orange roof peak with a navy inner peak, suggesting a roofline and a
 * mountain summit ("Peak"). Text-based wordmark beside it.
 */
export function LogoMark({ className = "h-9 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 32"
      className={className}
      role="img"
      aria-label="PeakGuard Roofing logo"
    >
      <path d="M20 2 38 27 H29.5 L20 13.5 10.5 27 H2 Z" fill="#F47B20" />
      <path d="M20 13.5 29.5 27 H10.5 Z" fill="#142B45" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="PeakGuard Roofing — home">
      <LogoMark />
      <span className="leading-none">
        <span
          className={`block text-xl font-extrabold tracking-tight ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          PeakGuard
        </span>
        <span className="block text-[0.65rem] font-bold tracking-[0.32em] text-orange">
          ROOFING
        </span>
      </span>
    </Link>
  );
}

export function LogoFooter() {
  return <Logo dark />;
}

// Re-export brand name for convenience in components.
export const brandName = siteConfig.brandName;
