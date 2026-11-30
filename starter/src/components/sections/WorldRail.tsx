"use client";

import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import type { WorldCard } from "@/data/worlds";
import { cn } from "@/lib/utils";

type WorldRailProps = {
  title: string;
  /** Highlighted trailing word, rendered in brand blue. */
  highlight?: string;
  body?: string;
  /** Primary action under the frame, e.g. "About HitBox". */
  link: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
  tiles: WorldCard[];
  className?: string;
};

/**
 * "Worlds" band on the fixed pale surface: a heading, then a brand-blue frame
 * holding portrait key art. Five tiles share the frame from `lg` up; on tablets
 * and phones the track becomes a swipeable, snapping row where the next tile
 * always peeks in so it reads as scrollable. Each tile carries a category chip
 * up top and its title over a scrim at the foot.
 */
export function WorldRail({ title, highlight, body, link, secondaryLink, tiles, className }: WorldRailProps) {
  return (
    <section className={cn("bg-white py-14 text-[#0a1230] sm:py-20 lg:py-24", className)}>
      <Container width="default">
        <h2 className="text-3xl uppercase leading-none sm:text-4xl lg:text-[2.6rem]">
          {title}
          {highlight ? <span className="text-brand">{title ? " " : ""}{highlight}</span> : null}
        </h2>
        {body ? (
          <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-[#4c5470] sm:text-base">
            {body}
          </p>
        ) : null}
      </Container>

      {/* Frame. Bleeds to the screen edge on phones, rounded inside the grid from sm. */}
      <Container width="wide" className="mt-8 px-0 sm:mt-10 sm:px-8">
        <div className="bg-brand p-2.5 shadow-[0_30px_60px_-30px_rgba(0,87,255,0.6)] sm:rounded-[1.75rem] sm:p-3.5">
          <ul
            className="scroll-rail flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-pl-0 sm:gap-3.5"
            aria-label={title}
          >
            {tiles.map((tile, i) => (
              <li
                key={tile.id}
                className="group/tile relative aspect-[3/4.3] w-[68vw] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#05081c] sm:w-[36vw] lg:w-auto lg:min-w-0 lg:flex-1"
              >
                <Image
                  src={tile.image.src}
                  alt={tile.image.alt}
                  fill
                  sizes="(min-width: 1400px) 17rem, (min-width: 1024px) 18vw, (min-width: 640px) 36vw, 68vw"
                  className="object-cover object-center transition-transform duration-500 group-hover/tile:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-linear-to-b from-[#05081c]/55 via-transparent to-[#05081c]/80" />

                <span className="absolute left-3 top-3 inline-flex -skew-x-12 bg-white px-2.5 py-1 font-display text-[10px] font-extrabold uppercase leading-none tracking-[0.1em] text-[#0a1230]">
                  <span className="skew-x-12">{tile.category}</span>
                </span>

                <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-white">
                  <span className="font-heading text-lg uppercase leading-[1.05] sm:text-xl">
                    {tile.title}
                  </span>
                  <span className="font-display text-[10px] font-semibold tracking-[0.14em] text-white/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container width="default" className="mt-8 flex flex-wrap gap-4">
        <Button href={link.href}>{link.label}</Button>
        {secondaryLink ? (
          <Button href={secondaryLink.href} variant="pale" className="group">
            {secondaryLink.label}
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
        ) : null}
      </Container>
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
