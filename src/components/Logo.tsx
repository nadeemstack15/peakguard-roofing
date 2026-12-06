import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * PeakGuard Roofing logo — the user's own logo artwork:
 * an orange roof peak with a navy inner peak, "PeakGuard" in navy and
 * "ROOFING" in orange. Header uses the original JPG (white background,
 * on the white nav); footer uses a transparent PNG with the navy
 * wordmark recoloured white (on the navy footer).
 */
export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label="PeakGuard Roofing — home">
      <Image
        src="/logo-peakguard.jpg"
        alt="PeakGuard Roofing"
        width={1600}
        height={533}
        priority
        className="h-10 w-auto"
      />
    </Link>
  );
}

export function LogoFooter() {
  return (
    <Link href="/" className="flex items-center" aria-label="PeakGuard Roofing — home">
      <Image
        src="/logo-peakguard-footer.png"
        alt="PeakGuard Roofing"
        width={1600}
        height={533}
        className="h-10 w-auto"
      />
    </Link>
  );
}

// Re-export brand name for convenience in components.
export const brandName = siteConfig.brandName;
