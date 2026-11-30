import Image from "next/image";

import { cn } from "@/lib/utils";
import type { FeatureBannerItem } from "@/types";

type FeatureBannerProps = {
  banner: FeatureBannerItem;
  /** `slash` lays a translucent brand-blue diagonal across the right side. */
  accent?: "none" | "slash";
  /** Edge-to-edge: square corners, a touch taller. For a full-bleed band. */
  flush?: boolean;
  className?: string;
};

/**
 * A wide, rounded image banner closing out a section: key art edge to edge
 * with a headline and one line of copy over a left-hand scrim. It carries its
 * own dark surface, so it reads the same on a brand band or a page surface.
 */
export function FeatureBanner({ banner, accent = "none", flush = false, className }: FeatureBannerProps) {
  return (
    <figure
      className={cn(
        "relative isolate m-0 flex items-center overflow-hidden bg-scrim",
        flush
          ? "min-h-52 sm:min-h-64 lg:min-h-[22rem]"
          : "min-h-44 rounded-card sm:min-h-52 lg:min-h-[13rem]",
        className,
      )}
    >
      <Image
        src={banner.image.src}
        alt={banner.image.alt}
        fill
        sizes="(min-width: 1400px) 1400px, 100vw"
        className="-z-20 object-cover object-center"
      />

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-scrim/85 via-scrim/45 to-transparent" />

      {accent === "slash" ? (
        <div
          aria-hidden
          className="absolute inset-y-0 right-[12%] -z-10 hidden w-[14%] -skew-x-[22deg] bg-brand/55 mix-blend-screen sm:block"
        />
      ) : null}

      <figcaption className={cn("px-6 py-8 text-white sm:px-8", flush && "lg:px-[9.5vw]")}>
        <span className="font-heading block text-2xl leading-tight sm:text-4xl">
          {banner.title}
        </span>
        <span className="mt-2 block max-w-xl font-body text-sm text-white/85 sm:text-base">
          {banner.body}
        </span>
      </figcaption>
    </figure>
  );
}
