import type { ComponentType, SVGProps } from "react";

import SpecularButton from "@/components/ui/SpecularButton";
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
    <div className={cn("grid", dark ? "gap-[18px]" : "gap-4", columnClasses[columns], className)}>
      {features.map((feature, index) => {
        const Icon = feature.icon;
        const isFeatured = index === featured;

        const content = (
          <>
            {Icon ? (
              <span
                className={cn(
                  "grid place-items-center transition-colors duration-300",
                  dark || onPaper ? "mb-5 size-6" : "mb-6 size-12 rounded-[10px] ring-1",
                  onBrand && "bg-white/15 text-white ring-white/30 group-hover/card:bg-white group-hover/card:text-brand",
                  onPaper && "text-[#0a1230]",
                  dark && "text-white",
                  !onBrand &&
                    !onPaper &&
                    !dark &&
                    "bg-brand/15 text-brand-bright ring-brand/30 group-hover/card:bg-brand group-hover/card:text-white",
                )}
              >
                <Icon className={dark || onPaper ? "size-5" : "size-5.5"} />
              </span>
            ) : null}

            <h3
              className={cn(
                "leading-snug tracking-normal",
                dark ? "text-xl font-normal sm:text-[22px]" : onPaper ? "text-lg font-normal xl:text-xl" : "text-[13px]",
              )}
            >
              {feature.title}
            </h3>
            <p
              className={cn(
                "mt-3 font-body text-sm leading-relaxed xl:text-[15px]",
                onBrand && "text-white",
                onPaper && "text-[13px] text-[#111827] xl:text-[13px]",
                dark && "text-white/80 group-hover/card:text-white",
                !onBrand && !onPaper && !dark && "text-muted",
              )}
            >
              {feature.body}
            </p>
          </>
        );

        // The pale band's cards carry the WebGL specular rim: a highlight
        // that slides round the border towards the cursor.
        if (onPaper) {
          return (
            <SpecularButton
              key={feature.title}
              as="article"
              size="card"
              radius={14}
              tint={isFeatured ? "#ffffff" : "#ebe9fb"}
              tintOpacity={1}
              textColor="#0a1230"
              lineColor="#0057ff"
              baseColor={isFeatured ? "#5b9bff" : "#d6d3f0"}
              idleIntensity={isFeatured ? 0.7 : 0.25}
              className={cn(
                "group/card p-6 transition-transform duration-300 hover:-translate-y-1.5 sm:p-7",
                isFeatured && "ring-1 ring-[#5b9bff] shadow-[0_18px_40px_-20px_rgba(0,87,255,0.45)]",
              )}
            >
              {content}
            </SpecularButton>
          );
        }

        return (
          <article
            key={feature.title}
            className={cn(
              "group/card flex flex-col ring-1 transition-all duration-300",
              dark
                ? // Figma: 24px radius, 24px padding, 202px min height. On hover the
                  // card turns brand blue and tilts about 1.2deg, alternating
                  // direction across the grid.
                  cn(
                    "min-h-[202px] rounded-[24px] p-6 ring-white/10 hover:bg-brand hover:ring-white/25",
                    index % 2 === 0 ? "hover:-rotate-[1.2deg]" : "hover:rotate-[1.2deg]",
                  )
                : "rounded-card p-6 hover:-translate-y-1.5 sm:p-7",
              onBrand && "bg-white/12 ring-white/25 hover:ring-white",
              onPaper &&
                (isFeatured
                  ? "bg-white text-[#0a1230] ring-2 ring-brand shadow-[0_18px_40px_-18px_rgba(0,87,255,0.55)]"
                  : "bg-white/70 text-[#0a1230] ring-[#0a1230]/10 hover:ring-brand"),
              dark &&
                (isFeatured ? "bg-brand text-white" : "bg-[#0b1230] text-white"),
              !onBrand &&
                !onPaper &&
                !dark &&
                "bg-ink-soft ring-fg/10 hover:ring-brand-bright/70",
            )}
          >
            {content}
          </article>
        );
      })}
    </div>
  );
}
