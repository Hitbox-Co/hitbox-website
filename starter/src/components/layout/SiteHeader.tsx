"use client";

import Link from "next/link";
import type { SVGProps } from "react";

import { Logo } from "@/components/brand/Logo";
import { MainNav } from "@/components/layout/MainNav";
import { MobileNav } from "@/components/layout/MobileNav";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Container } from "@/components/ui/Container";
import { headerActions } from "@/data/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  );
}

const pillBase =
  "group inline-flex h-9 items-center justify-center gap-2.5 whitespace-nowrap rounded-[18px_11px_19px_14px] px-4 font-display text-[10px] font-semibold uppercase tracking-[0.02em] transition-all duration-200 active:translate-y-px lg:h-11 lg:rounded-[24px_15px_26px_19px] lg:px-3.5 lg:text-[10px] xl:h-12 xl:rounded-[27px_17px_29px_21px] xl:px-4 xl:text-[11px]";

/**
 * Floating header: a white pill inset from the screen edges, riding over the
 * hero art. Logo left, the primary nav centred, the two conversion actions
 * right as rounded pills. The pill is a fixed light surface, so its type is
 * pinned dark in both themes. A soft shadow appears once the page scrolls.
 *
 * Below `lg` the same pill carries the logo, the theme toggle and a compact
 * action; the rest of the navigation lives in the bottom tab bar.
 */
export function SiteHeader() {
  const scrolled = useScrolled(40);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-80 pt-[calc(env(safe-area-inset-top)+0.5rem)] lg:pt-[calc(env(safe-area-inset-top)+0.75rem)]">
      <Container width="full" className="px-3 sm:px-6 lg:px-8">
        {/* Pixel cap, not rem: the root size steps down on wide screens, which
            would shrink this bar while its pixel-sized content stayed put. */}
        <div
          className={cn(
            "pointer-events-auto mx-auto flex max-w-[1400px] h-14 items-center justify-between gap-3 rounded-[28px_17px_30px_22px] bg-white pl-4 pr-2 transition-shadow duration-300 lg:h-[4rem] lg:rounded-[36px_22px_39px_28px] lg:gap-2 lg:pl-5 lg:pr-2.5 xl:gap-4 xl:pl-6",
            scrolled
              ? "shadow-[0_14px_40px_-12px_rgba(3,10,40,0.55)]"
              : "shadow-[0_8px_28px_-14px_rgba(3,10,40,0.45)]",
          )}
        >
          {/* MobileNav renders only its portalled drawer; the bottom tab bar
              opens it, so there is no menu button up here. */}
          <MobileNav />
          <Logo size="header" tone="onLight" className="shrink-0" />

          <div className="hidden flex-1 justify-center lg:flex">
            <MainNav />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Dropped at lg, where the pill is tightest; back from xl up. */}
            <span className="lg:hidden xl:inline-flex">
              <ThemeToggle tone="onLight" />
            </span>

            {/* Phones and tablets: one compact action. Below lg, Join is the
                raised centre tab of the bottom bar. */}
            <Link
              href={headerActions.secondary.href}
              className={cn(
                pillBase,
                "bg-[#2f5bea] text-white hover:bg-brand-bright lg:hidden",
              )}
            >
              {headerActions.secondary.shortLabel}
            </Link>

            {/* Desktop. The wrappers carry the breakpoint rather than the
                links, so the `inline-flex` in `pillBase` never fights `hidden`. */}
            <span className="hidden lg:inline-flex">
              <Link
                href={headerActions.secondary.href}
                className={cn(
                  pillBase,
                  "border border-[#0a1230] text-[#0a1230] hover:bg-[#0a1230] hover:text-white",
                )}
              >
                {headerActions.secondary.label}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </span>
            <span className="hidden lg:inline-flex">
              <Link
                href={headerActions.primary.href}
                className={cn(pillBase, "bg-[#2f5bea] text-white hover:bg-brand")}
              >
                {headerActions.primary.label}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </span>
          </div>
        </div>
      </Container>
    </header>
  );
}
