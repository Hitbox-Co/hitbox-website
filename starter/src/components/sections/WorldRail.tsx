"use client";

import Image from "next/image";
import Link from "next/link";

import { LogoMark } from "@/components/brand/LogoMark";
import { Container } from "@/components/ui/Container";
import {
  ArrowDownRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/Icons";
import type { WorldCard } from "@/data/worlds";
import { useScrollRail } from "@/hooks/useScrollRail";
import { cn } from "@/lib/utils";

type WorldRailProps = {
  title: string;
  /** Overline link set beside the heading, e.g. "About HitBox". */
  link: { label: string; href: string };
  tiles: WorldCard[];
  className?: string;
};

/**
 * Publisher-style world rail: a deep navy band carrying the heading, then a
 * full-bleed track of portrait key art. Four tiles fill the width on desktop;
 * smaller screens scroll. Each tile carries the HitBox mark, its category and
 * title up top and a running "01 / 04" counter at the foot.
 *
 * The paging discs sit on top of the artwork and stay visible, fading out
 * rather than disappearing when a direction runs out.
 */
export function WorldRail({ title, link, tiles, className }: WorldRailProps) {
  const { ref, scrollBy, canScrollLeft, canScrollRight } = useScrollRail<HTMLDivElement>();
  const total = String(tiles.length).padStart(2, "0");

  return (
    <section className={cn("relative isolate bg-navy-deep text-white", className)}>
      {/* Heading band */}
      <div className="relative overflow-hidden bg-linear-to-r from-[#000f33] via-navy-deep to-navy">
        <Container
          width="default"
          className="flex min-h-56 flex-col items-start justify-end gap-4 pb-12 pt-24 sm:min-h-72 sm:flex-row sm:items-end sm:justify-start sm:gap-10 lg:min-h-[21rem]"
        >
          <h2 className="text-4xl uppercase leading-none sm:text-5xl">{title}</h2>

          <Link
            href={link.href}
            className="group mb-1 inline-flex shrink-0 items-center gap-2 border-b-2 border-white/70 pb-1.5 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-white transition-colors hover:border-brand-bright hover:text-brand-bright"
          >
            {link.label}
            <ArrowDownRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </Link>
        </Container>
      </div>

      {/* Full-bleed tile track */}
      <div className="relative">
        <div
          ref={ref}
          className="scroll-rail flex snap-x snap-mandatory gap-3 overflow-x-auto"
        >
          {tiles.map((tile, i) => (
            <figure
              key={tile.id}
              className="group/tile relative m-0 aspect-[463/650] w-[78vw] shrink-0 snap-start overflow-hidden sm:w-[44vw] lg:w-[calc((100%-2.25rem)/4)]"
            >
              <Image
                src={tile.image.src}
                alt={tile.image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 44vw, 78vw"
                className="object-cover object-center transition-transform duration-500 group-hover/tile:scale-[1.04]"
              />

              {/* Scrims keep the overlaid type readable on bright art */}
              <div className="absolute inset-0 bg-linear-to-b from-scrim/70 via-transparent to-scrim/60" />

              <figcaption className="absolute inset-0 flex flex-col justify-between p-5">
                <div>
                  <span className="flex items-center gap-2">
                    <LogoMark tone="onDark" className="h-7 w-auto" />
                    <span className="leading-none">
                      <span className="block font-display text-base font-extrabold">HitBox</span>
                      <span className="block font-display text-[8px] font-semibold uppercase tracking-[0.2em] text-white/70">
                        Collectibles
                      </span>
                    </span>
                  </span>

                  <span className="mt-8 block font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                    {tile.category}
                  </span>
                  <span className="font-heading mt-2 block text-3xl uppercase leading-[1.05] xl:text-4xl">
                    {tile.title}
                  </span>
                </div>

                <span className="font-heading block w-fit border-t-2 border-white/80 pt-2 text-xs tracking-[0.12em]">
                  {String(i + 1).padStart(2, "0")} / {total}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Paging discs, laid over the artwork */}
        <RailDisc
          side="left"
          label={`Scroll ${title} backwards`}
          faded={!canScrollLeft}
          onClick={() => scrollBy("left")}
        >
          <ChevronLeftIcon className="size-5" />
        </RailDisc>
        <RailDisc
          side="right"
          label={`Scroll ${title} forwards`}
          faded={!canScrollRight}
          onClick={() => scrollBy("right")}
        >
          <ChevronRightIcon className="size-5" />
        </RailDisc>
      </div>
    </section>
  );
}

export function RailDisc({
  side,
  label,
  faded,
  onClick,
  children,
}: {
  side: "left" | "right";
  label: string;
  /** End of the track in this direction: stays put, just dims. */
  faded: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={faded}
      className={cn(
        "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full text-white backdrop-blur-sm transition-all duration-200 sm:size-12",
        faded
          ? "pointer-events-none bg-white/15 opacity-60"
          : "bg-white/25 hover:bg-brand",
        side === "left" ? "left-4" : "right-4",
      )}
    >
      {children}
    </button>
  );
}
