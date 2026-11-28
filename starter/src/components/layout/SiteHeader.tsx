"use client";

import Link from "next/link";

import { Logo } from "@/components/brand/Logo";
import { MainNav } from "@/components/layout/MainNav";
import { MobileNav } from "@/components/layout/MobileNav";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { headerActions } from "@/data/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

/**
 * One-row header: logo left, the primary nav centred, the theme toggle and
 * conversion actions right. Transparent over the hero in the dark theme,
 * solid once the page scrolls (and always solid in daylight).
 */
export function SiteHeader() {
  const scrolled = useScrolled(40);

  return (
    <header
      className={cn(
        // The viewport is `cover` (for the bottom tab bar), so on notched
        // phones the bar pads itself below the status bar.
        "fixed inset-x-0 top-0 z-80 pt-[env(safe-area-inset-top)] transition-all duration-300",
        scrolled
          ? "border-b border-line bg-ink/90 backdrop-blur-xl"
          : // Transparent over the hero art in the dark theme; in daylight the
            // bar stays opaque, since dark art would swallow dark type.
            "border-b border-transparent bg-linear-to-b from-ink/85 to-transparent light:border-line light:bg-ink/90 light:backdrop-blur-xl",
      )}
    >
      <Container width="full" className="px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex h-14 items-center justify-between gap-3 lg:h-12 lg:gap-4">
          {/* MobileNav renders only its portalled drawer; the bottom tab bar
              opens it, so there is no menu button up here. */}
          <MobileNav />
          <Logo size="header" className="shrink-0" />

          <div className="hidden flex-1 justify-center lg:flex">
            <MainNav />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            {/* Phones and tablets: a compact rounded pill, app-style. */}
            <Link
              href={headerActions.secondary.href}
              className="inline-flex h-9 items-center rounded-full bg-brand px-3.5 font-display text-[11px] font-semibold uppercase whitespace-nowrap text-white shadow-[0_6px_16px_-6px_rgba(0,87,255,0.7)] transition-colors hover:bg-brand-bright lg:hidden"
            >
              {headerActions.secondary.shortLabel}
            </Link>

            {/* Desktop: the house slanted buttons. The wrappers carry the
                breakpoint, not the Button: Button's own `inline-flex` and a
                `hidden` class are both display utilities, and `inline-flex`
                wins, so the button never hid. Below lg, Join is the raised
                centre tab of the bottom bar. */}
            <span className="hidden lg:inline-flex">
              <Button href={headerActions.secondary.href} variant="brandOutline" size="xs">
                {headerActions.secondary.label}
              </Button>
            </span>
            <span className="hidden lg:inline-flex">
              <Button href={headerActions.primary.href} size="xs">
                {headerActions.primary.label}
              </Button>
            </span>
          </div>
        </div>
      </Container>
    </header>
  );
}
