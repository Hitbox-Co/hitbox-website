"use client";

import Image from "next/image";

import { RailDisc } from "@/components/sections/WorldRail";
import { ArrowDownRightIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";
import { useScrollRail } from "@/hooks/useScrollRail";
import type { CampaignCard } from "@/types";

type CampaignRailProps = {
  label: string;
  cards: CampaignCard[];
};

/**
 * Full-bleed strip of campaign key art on a deep navy field. Artwork with its
 * own typography is shown clean; a card without art is set as a type poster.
 * Cards share one height and take their width from the art, so nothing is
 * cropped. The track scrolls on narrow screens and pages with the discs.
 */
export function CampaignRail({ label, cards }: CampaignRailProps) {
  const { ref, scrollBy, canScrollLeft, canScrollRight } = useScrollRail<HTMLDivElement>();

  return (
    <section aria-label={label} className="relative isolate bg-navy-deep py-1.5">
      <div
        ref={ref}
        className="scroll-rail flex h-[22rem] snap-x snap-mandatory gap-0.5 overflow-x-auto sm:h-[28rem] lg:h-[34rem]"
      >
        {cards.map((card) =>
          card.image ? (
            <figure
              key={card.id}
              className="relative m-0 h-full shrink-0 snap-start overflow-hidden bg-black"
            >
              <Image
                src={card.image.src}
                alt={card.image.alt}
                width={900}
                height={900}
                sizes="(min-width: 1024px) 50vw, 90vw"
                className="h-full w-auto max-w-none object-contain"
              />
            </figure>
          ) : (
            <TypeCard key={card.id} card={card} />
          ),
        )}
      </div>

      <RailDisc
        side="left"
        label={`Scroll ${label} backwards`}
        faded={!canScrollLeft}
        onClick={() => scrollBy("left")}
      >
        <ChevronLeftIcon className="size-5" />
      </RailDisc>
      <RailDisc
        side="right"
        label={`Scroll ${label} forwards`}
        faded={!canScrollRight}
        onClick={() => scrollBy("right")}
      >
        <ChevronRightIcon className="size-5" />
      </RailDisc>
    </section>
  );
}

/** A campaign announced in type alone, for releases without key art yet. */
function TypeCard({ card }: { card: CampaignCard }) {
  return (
    <article className="relative flex h-full w-[80vw] shrink-0 snap-start flex-col justify-between overflow-hidden bg-linear-to-b from-[#101423] via-[#0a1840] to-black p-6 text-white sm:w-[26rem] lg:w-[27rem]">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2/3 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, color-mix(in srgb, var(--color-brand-bright) 55%, transparent), transparent 70%)",
        }}
      />

      <div className="relative">
        <h3 className="font-display text-6xl font-black uppercase leading-[0.85] tracking-tight sm:text-7xl">
          {card.headline}
        </h3>
        <p className="mt-4 font-display text-4xl font-black uppercase leading-none tracking-tight sm:text-5xl">
          {card.subheadline}
        </p>
        <p className="mt-2 font-display text-[11px] font-extrabold uppercase tracking-[0.06em]">
          {card.tagline}
        </p>
      </div>

      {card.status ? (
        <p className="relative inline-flex items-center gap-1 px-4 font-display text-xs font-extrabold uppercase">
          {card.status}
          <ArrowDownRightIcon className="size-3 -rotate-90" />
        </p>
      ) : null}
    </article>
  );
}
