import { LeadSmartButton } from "./LeadSmartButton";
import { activePhoneDisplay, activePhoneHref } from "@/config/site";

/**
 * Estimate request block.
 *
 * This used to be a hand-built form with NO backend — it validated
 * client-side and redirected to /thank-you without sending the lead
 * anywhere. On 16 Dec 2026 LeadSmart issued the real form embed
 * (category 15, Roofing), so the fake form was replaced with the
 * LeadSmart button: clicking it opens the LeadSmart estimate form
 * (embed script in the root layout), which actually delivers the lead.
 * The `variant` / `defaultService` props are kept so the existing call
 * sites (homepage compact block, /get-a-free-estimate, /contact) did
 * not need to change.
 */
export function EstimateForm({
  variant = "full",
}: {
  variant?: "full" | "compact";
  defaultService?: string;
}) {
  const compact = variant === "compact";
  return (
    <div className="text-center">
      <p className="text-base leading-relaxed text-slate-600">
        {compact
          ? "Tap below and answer a few quick questions about your roof — a local roofing professional will follow up with your free, no-obligation estimate."
          : "Tap below and answer a few quick questions about your roof and ZIP code. A local roofing professional will contact you to arrange the free inspection and your written estimate."}
      </p>
      <LeadSmartButton className="mt-5 w-full sm:w-auto" />
      <p className="mt-4 text-sm text-slate-500">
        Prefer to talk? Call{" "}
        <a
          href={activePhoneHref()}
          className="font-bold text-orange hover:text-orange-dark"
        >
          {activePhoneDisplay()}
        </a>
      </p>
      <p className="mt-3 text-xs text-slate-500">
        Free &amp; no obligation. Your information is used only to arrange
        your estimate.
      </p>
    </div>
  );
}
