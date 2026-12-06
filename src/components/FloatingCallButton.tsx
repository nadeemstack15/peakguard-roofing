import { activePhoneHref } from "@/config/site";

/**
 * Floating "Call Now" button, fixed on screen while scrolling on EVERY page.
 * A plain anchor — no client JS. The href comes from activePhoneHref(), so a
 * future LeadSmart tracking number is picked up automatically.
 */
export function FloatingCallButton() {
  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-5 sm:right-5">
      {/* Subtle pulse ring behind the button to draw the eye. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-[#F47B20] opacity-60"
      />
      <a
        href={activePhoneHref()}
        aria-label="Call PeakGuard Roofing now"
        className="relative flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F47B20] to-[#FF9A3D] px-5 py-3.5 text-base font-bold text-white shadow-2xl transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#F47B20]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
            clipRule="evenodd"
          />
        </svg>
        Call Now
      </a>
    </div>
  );
}
