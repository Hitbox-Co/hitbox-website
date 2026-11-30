import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Small uppercase label above the heading. */
  eyebrow?: string;
  title: string;
  /** Trailing phrase rendered in brand blue, e.g. "Together". */
  highlight?: string;
  body?: string;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h2" | "h3";
  /** Puts the highlight on its own line. */
  breakHighlight?: boolean;
  /** `onBrand` for headings sitting on a brand-blue band. */
  tone?: "theme" | "onBrand" | "onPaper" | "onNight";
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  body,
  children,
  align = "left",
  className,
  as: Tag = "h2",
  breakHighlight = false,
  tone = "theme",
}: SectionHeadingProps) {
  const onBrand = tone === "onBrand";
  const onPaper = tone === "onPaper";
  const onNight = tone === "onNight";
  const fixedTone = onPaper || onNight;

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "mb-4 font-display text-xs font-extrabold uppercase tracking-[0.2em]",
            onBrand || onNight ? "text-white" : "text-brand-bright",
          )}
        >
          {eyebrow}
        </span>
      ) : null}

      <Tag
        className={cn(
          Tag === "h2"
            ? fixedTone
              ? "text-3xl sm:text-4xl lg:text-[2.6rem]"
              : "text-3xl sm:text-5xl"
            : "text-2xl sm:text-3xl",
          onPaper && "text-[#0a1230]",
          onNight && "text-white",
        )}
      >
        {title}
        {highlight ? (
          <>
            {breakHighlight ? <br /> : " "}
            <span className={onBrand ? "text-brand-pale" : fixedTone ? "text-brand" : "text-brand-bright"}>
              {highlight}
            </span>
          </>
        ) : null}
      </Tag>

      {body ? (
        <p
          className={cn(
            "mt-5 max-w-2xl font-body text-base leading-relaxed",
            onBrand || onNight ? "text-white/80" : onPaper ? "text-[#4c5470]" : "text-muted",
          )}
        >
          {body}
        </p>
      ) : null}

      {children}
    </div>
  );
}
