import type { ComponentType, SVGProps } from "react";

import type { Feature } from "@/types";
import { cn } from "@/lib/utils";

type FeatureWithIcon = Feature & {
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

type FeatureGridProps = {
  features: FeatureWithIcon[];
  columns?: 2 | 3 | 4;
  className?: string;
  /** `onBrand` for grids on a brand-blue band, `onPaper` for the fixed pale
   *  band (white cards), `dark` for navy cards on a pale surface. */
  tone?: "theme" | "onBrand" | "onPaper" | "dark";
  /** Index of one card to paint as the highlighted brand card. */
  featured?: number;
};

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

/** The repeating benefits block used on most pages. */
export function FeatureGrid({
  features,
  columns = 4,
  className,
  tone = "theme",
  featured,
}: FeatureGridProps) {
  const onBrand = tone === "onBrand";
  const onPaper = tone === "onPaper";
  const dark = tone === "dark";

  return (
    <div className={cn("grid gap-4", columnClasses[columns], className)}>
      {features.map((feature, index) => {
        const Icon = feature.icon;
        const isFeatured = index === featured;

        return (
          <article
            key={feature.title}
            className={cn(
              "group/card flex flex-col rounded-card p-6 ring-1 transition-all duration-300 hover:-translate-y-1.5 sm:p-7",
              onBrand && "bg-white/12 ring-white/25 hover:ring-white",
              onPaper &&
                (isFeatured
                  ? "bg-white text-[#0a1230] ring-2 ring-brand shadow-[0_18px_40px_-18px_rgba(0,87,255,0.55)]"
                  : "bg-white/70 text-[#0a1230] ring-[#0a1230]/10 hover:ring-brand"),
              dark &&
                (isFeatured
                  ? "bg-brand text-white ring-white/20"
                  : "bg-[#0b1230] text-white ring-white/10 hover:ring-brand-bright/70"),
              !onBrand &&
                !onPaper &&
                !dark &&
                "bg-ink-soft ring-fg/10 hover:ring-brand-bright/70",
            )}
          >
            {Icon ? (
              <span
                className={cn(
                  "mb-6 grid size-12 place-items-center rounded-[10px] ring-1 transition-colors duration-300",
                  onBrand && "bg-white/15 text-white ring-white/30 group-hover/card:bg-white group-hover/card:text-brand",
                  onPaper && "bg-brand/10 text-brand ring-brand/25 group-hover/card:bg-brand group-hover/card:text-white",
                  dark &&
                    (isFeatured
                      ? "bg-white/20 text-white ring-white/30"
                      : "bg-white/8 text-brand-bright ring-white/15 group-hover/card:bg-brand group-hover/card:text-white"),
                  !onBrand &&
                    !onPaper &&
                    !dark &&
                    "bg-brand/15 text-brand-bright ring-brand/30 group-hover/card:bg-brand group-hover/card:text-white",
                )}
              >
                <Icon className="size-5.5" />
              </span>
            ) : null}

            <h3 className="text-[13px] leading-snug tracking-normal">{feature.title}</h3>
            <p
              className={cn(
                "mt-3 font-body text-sm leading-relaxed xl:text-[15px]",
                onBrand && "text-white",
                onPaper && "text-[#4c5470]",
                dark && (isFeatured ? "text-white/90" : "text-white/65"),
                !onBrand && !onPaper && !dark && "text-muted",
              )}
            >
              {feature.body}
            </p>
          </article>
        );
      })}
    </div>
  );
}
