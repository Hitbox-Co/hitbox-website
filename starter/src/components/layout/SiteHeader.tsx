"use client";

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
        "fixed inset-x-0 top-0 z-80 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-ink/90 backdrop-blur-xl"
          : // Transparent over the hero art in the dark theme; in daylight the
            // bar stays opaque, since dark art would swallow dark type.
            "border-b border-transparent bg-linear-to-b from-ink/85 to-transparent light:border-line light:bg-ink/90 light:backdrop-blur-xl",
      )}
    >
      <Container width="full" className="lg:px-12 xl:px-16">
        <div className="flex h-12 items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <MobileNav />
            <Logo />
          </div>

          <div className="hidden flex-1 justify-center lg:flex">
            <MainNav />
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            {/* The wrapper carries the breakpoint, not the Button: Button's
                own `inline-flex` and a `hidden` class are both display
                utilities, and `inline-flex` wins, so the button never hid. */}
            <span className="hidden sm:inline-flex">
              <Button href={headerActions.secondary.href} variant="brandOutline" size="xs">
                {headerActions.secondary.label}
              </Button>
            </span>
            <Button href={headerActions.primary.href} size="xs">
              {headerActions.primary.label}
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
