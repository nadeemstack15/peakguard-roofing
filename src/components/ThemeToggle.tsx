"use client";

export type Theme = "light" | "dark";

/** Storage key shared with the inline theme script in layout.tsx. */
export const THEME_STORAGE_KEY = "peakguard-theme";

/**
 * Light / dark mode toggle button.
 *
 * Controlled by the Header (which owns the theme state): the button only
 * renders the current theme and reports the click. The actual switch —
 * toggling `.dark` on <html> and saving the choice — lives in the Header
 * so the desktop and mobile instances always stay in sync.
 */
export function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-navy text-navy transition hover:bg-mist"
    >
      <span aria-hidden="true" className="text-lg leading-none">
        {dark ? "☀" : "☾"}
      </span>
    </button>
  );
}
