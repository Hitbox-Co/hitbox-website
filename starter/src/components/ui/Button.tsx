import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "brandOutline"
  | "onArt"
  | "light"
  | "dark"
  | "pale"
  | "darkOutline"
  | "ghost";
export type ButtonSize = "xs" | "sm" | "md" | "lg";
/**
 * `organic` is the default, taken from the Figma buttons: four different corner
 * radii (top-left, top-right, bottom-right, bottom-left), so the pill reads as
 * hand-drawn rather than a perfect capsule. `slant` is the older parallelogram;
 * `square` is the plain opt-out.
 */
export type ButtonShape = "square" | "slant" | "organic";

const base =
  "inline-flex items-center justify-center gap-2 font-display font-semibold uppercase tracking-normal transition-all duration-200 disabled:pointer-events-none disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  // Text on a brand fill stays white in both themes.
  primary:
    "bg-brand text-white hover:bg-brand-bright hover:shadow-[var(--shadow-lift)] active:translate-y-px",
  // Outlined, and follows the theme — for buttons sitting on page surfaces.
  secondary:
    "border-2 border-fg/60 text-fg hover:border-fg hover:bg-fg hover:text-ink active:translate-y-px",
  // Brand-blue outline. The border token follows the theme, so it deepens to
  // #0047db in light mode where the brighter blue would not clear AA.
  brandOutline:
    "border-2 border-brand text-fg hover:bg-brand hover:text-white hover:border-brand active:translate-y-px",
  // Outlined in white, for buttons sitting on key art or a brand band.
  onArt:
    "border-2 border-white/70 text-white hover:border-white hover:bg-white hover:text-navy-deep active:translate-y-px",
  light: "bg-white text-navy-deep hover:bg-brand-pale active:translate-y-px",
  // Solid navy and navy outline, for buttons on the fixed pale band.
  // Pale blue fill with blue type, the quiet partner to a primary button.
  pale: "bg-[#d9e4ff] text-brand hover:bg-brand hover:text-white active:translate-y-px",
  dark: "bg-[#0a1230] text-white hover:bg-brand active:translate-y-px",
  darkOutline:
    "border-2 border-[#0a1230]/70 text-[#0a1230] hover:bg-[#0a1230] hover:text-white active:translate-y-px",
  ghost: "text-fg/80 hover:text-fg",
};

const sizes: Record<ButtonSize, string> = {
  // Header actions: compact enough to share a phone-width bar with the logo.
  xs: "h-8 whitespace-nowrap px-2 text-[9px] sm:px-3 sm:text-[10px] lg:h-7 lg:px-3.5",
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-7 text-sm",
  lg: "h-13 px-9 text-base",
};

const shapes: Record<ButtonShape, string> = {
  square: "rounded-[4px]",
  slant: "rounded-none -skew-x-12",
  organic: "",
};

/**
 * Figma measures the lg button (51.79px tall) at 29.27 / 18.01 / 31.52 / 22.52px.
 * The smaller sizes scale those radii with their height.
 */
const organicRadii: Record<ButtonSize, string> = {
  xs: "rounded-[16px_10px_17px_12px]",
  sm: "rounded-[20px_13px_22px_16px]",
  md: "rounded-[25px_15px_27px_19px]",
  lg: "rounded-[29.27px_18.01px_31.52px_22.52px]",
};

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  className?: string;
};

type AsLink = CommonProps & { href: string };
type AsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: AsLink | AsButton) {
  const {
    children,
    variant = "primary",
    size = "md",
    shape = "organic",
    className,
    ...rest
  } = props as AsButton & { href?: string };

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    shapes[shape],
    shape === "organic" && organicRadii[size],
    className,
  );

  // The box is skewed, so the label is counter-skewed to stay upright.
  const label =
    shape === "slant" ? (
      <span className="flex items-center gap-2 skew-x-12">{children}</span>
    ) : (
      children
    );

  if (typeof props.href === "string") {
    return (
      <Link href={props.href} className={classes}>
        {label}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {label}
    </button>
  );
}
