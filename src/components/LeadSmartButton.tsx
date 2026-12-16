import { leadSmartFormHref } from "@/config/site";

/**
 * LeadSmart "Get a Free Estimate" button.
 *
 * The href and the `polyares-quote-button btn btn-success btn-large`
 * classes are exactly what LeadSmart issued — the embed script loaded in
 * the root layout hooks into `polyares-quote-button` and opens the
 * estimate form (category 15, Roofing) instead of navigating. Do not
 * rename those classes. The extra Tailwind classes only shape it to the
 * site design (orange pill); if the embed script fails to load, the
 * href still takes the visitor to the LeadSmart form directly.
 */
export function LeadSmartButton({
  className = "",
  label = "Get a Free Estimate",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={leadSmartFormHref()}
      className={`polyares-quote-button btn btn-success btn-large inline-block rounded-full bg-orange px-7 py-3.5 text-center text-base font-bold text-white shadow-lg transition hover:bg-orange-dark ${className}`}
    >
      {label}
    </a>
  );
}
