import Image from "next/image";

import type { CollectibleCard } from "@/types";

type CollectibleStripProps = {
  cards: CollectibleCard[];
};

function HeartIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4" aria-hidden>
      <path
        strokeLinejoin="round"
        d="M10 16.5S3 12.3 3 7.6A3.6 3.6 0 0 1 10 6.2a3.6 3.6 0 0 1 7 1.4c0 4.7-7 8.9-7 8.9Z"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-3.5 text-[#f5a800]" fill="currentColor" aria-hidden>
      <path d="m10 1.8 2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8 4.9 17.5l1-5.7-4.1-4 5.7-.8L10 1.8Z" />
    </svg>
  );
}

/**
 * A pale band of trending-collectible cards drifting slowly left. The track
 * renders the cards twice so the loop is seamless; the second copy is hidden
 * from assistive tech. Hovering or focusing the strip pauses it, and reduced
 * motion stops it.
 *
 * Card metrics are from Figma: 260px wide, 6.12px radius, a 1.53px #dbeafe
 * border, white fill. The studio, price, points and rarity are sample data for
 * the interface preview, not real listings.
 */
export function CollectibleStrip({ cards }: CollectibleStripProps) {
  return (
    <section
      aria-label="Trending collectibles (interface preview)"
      className="overflow-hidden border-t-2 border-[#2563eb] bg-[#eceef5] py-12 text-[#0a1230] sm:py-16"
    >
      <ul className="collectible-marquee flex w-max gap-[10px]">
        {[...cards, ...cards].map((card, i) => {
          const hidden = i >= cards.length;

          return (
            <li
              key={`${card.id}-${i}`}
              aria-hidden={hidden || undefined}
              className="w-[220px] shrink-0 flex flex-col overflow-hidden rounded-[6.12px] border-[1.53px] border-[#dbeafe] bg-white sm:h-[386.94px] sm:w-[260px]"
            >
              <div className="relative aspect-[260/232] bg-[#e9e3ee]">
                <Image
                  src={card.image.src}
                  alt={hidden ? "" : card.image.alt}
                  fill
                  sizes="260px"
                  className="object-cover object-center"
                />
                <span
                  aria-hidden
                  className="absolute right-3 top-3 grid size-8 place-items-center rounded-[6px] bg-[#f0eef2] text-[#0a1230]"
                >
                  <HeartIcon />
                </span>
              </div>

              <div className="flex flex-1 flex-col px-3.5 pb-4 pt-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="max-w-[7.5rem] font-card text-base font-semibold leading-tight text-[#111827]">{card.name}</p>
                  <span className="shrink-0 rounded-[5px] border border-[#bfd4ff] bg-[#e6efff] px-2.5 py-1 font-card text-[10px] font-bold uppercase leading-none text-[#2563eb]">
                    {card.rarity}
                  </span>
                </div>

                <p className="mt-2.5 font-card text-xs font-medium uppercase text-[#6b7280]">{card.studio}</p>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="font-card text-[22.94px] font-bold leading-none text-[#111827]">{card.price}</span>
                  <span className="flex items-center gap-1 font-card text-[11px] font-bold text-[#2563eb]">
                    <StarIcon />
                    {card.points}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-center font-body text-xs text-[#7b8196]">
        Interface preview — sample collectibles, not live listings
      </p>
    </section>
  );
}
