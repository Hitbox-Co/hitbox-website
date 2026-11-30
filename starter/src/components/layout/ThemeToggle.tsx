"use client";

import { useEffect, useState } from "react";

import { MoonIcon, SunIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export type Theme = "dark" | "light";

/** Shared with the pre-paint script in the root layout. */
export const THEME_STORAGE_KEY = "hitbox:theme";

/**
 * Switches the site between the navy night palette and the daylight one by
 * setting `data-theme` on <html>, which re-points the colour tokens.
 *
 * The choice is remembered per browser; visitors who have never chosen get
 * whatever their OS asks for. The initial value is applied by an inline
 * script in the root layout, so this component only mirrors what is already
 * on the page — never fighting it on hydration.
 */
export function ThemeToggle({ className, tone = "theme" }: { className?: string; tone?: "theme" | "onLight" }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // Storage blocked: fall back to whatever the document already carries.
    }
    const current =
      stored === "light" || stored === "dark"
        ? (stored as Theme)
        : document.documentElement.dataset.theme === "light"
          ? "light"
          : "dark";

    document.documentElement.dataset.theme = current;
    setTheme(current);
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    const applied: Theme =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const flipped: Theme = applied === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = flipped;
    setTheme(flipped);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, flipped);
    } catch {
      // Private mode or blocked storage: the choice just won't persist.
    }
  };

  const Icon = next === "light" ? SunIcon : MoonIcon;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        tone === "onLight"
          ? // Inside the white header pill: a quiet round icon button.
            "grid size-9 shrink-0 place-items-center rounded-full border border-[#0a1230]/15 text-[#0a1230] transition-colors hover:bg-[#0a1230] hover:text-white"
          : cn(
              // Phones: a round icon button, app-style. Desktop: matches the nav's
              // brand-outline buttons — 2px blue border, sharp parallelogram.
              "grid size-9 shrink-0 place-items-center rounded-full border border-line-strong bg-fg/5 text-fg transition-colors hover:bg-brand hover:text-white",
              "lg:h-7 lg:w-8 lg:-skew-x-12 lg:rounded-none lg:border-2 lg:border-brand lg:bg-transparent",
            ),
        className,
      )}
    >
      <Icon className={cn("size-4", tone === "theme" && "lg:skew-x-12")} />
    </button>
  );
}
