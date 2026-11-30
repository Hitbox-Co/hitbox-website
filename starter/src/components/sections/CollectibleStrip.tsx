import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { ArrowDownRightIcon } from "@/components/ui/Icons";
import type { CollectibleCard } from "@/types";

type CollectibleStripProps = {
  /** Optional heading block; the landing design shows the cards alone. */
  title?: string;
  body?: string;
  link?: { label: string; href: string };
  cards: CollectibleCard[];
};

/**
 * "Collect. Trade. Own." — a brand-blue band with a framed strip of
 * collectible cards drifting slowly left. The track renders the cards twice
 * so the loop is seamless; the second copy is hidden from assistive tech.
 * Hovering or focusing the strip pauses it, and reduced motion stops it.
 */
export function CollectibleStrip({ title, body, link, cards }: CollectibleStripProps) {
  return (
    <section className="overflow-hidden bg-white py-12 text-[#0a1230] sm:py-16">
      {title ? (
      <Container width="default">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:gap-8">
            <h2 className="text-3xl normal-case leading-none sm:text-[2.75rem]">{title}</h2>
  
            <Link
              href={link?.href ?? "/"}
              className="group mb-1 inline-flex shrink-0 items-center gap-2 border-b-2 border-[#0a1230]/70 pb-1.5 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#0a1230] transition-colors hover:border-brand hover:text-brand"
            >
              {link?.label}
              <ArrowDownRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
          </div>
  
          <p className="mt-5 font-body text-sm text-[#4c5470] sm:text-base">{body}</p>
        </Container>
      ) : null}

      <Container width="wide" className={title ? "mt-10" : undefined}>
        <div className="overflow-hidden rounded-[2rem] border border-[#0a1230]/10 bg-white/60 px-4 py-6 sm:px-5 sm:py-8">
          <ul className="collectible-marquee flex w-max gap-4">
            {[...cards, ...cards].map((card, i) => (
              <li
                key={`${card.id}-${i}`}
                aria-hidden={i >= cards.length || undefined}
                className="w-56 shrink-0 overflow-hidden rounded-2xl border-[5px] border-scrim bg-scrim sm:w-72 lg:w-80"
              >
                <div className="relative aspect-[303/240] bg-white">
                  <Image
                    src={card.image.src}
                    alt={i >= cards.length ? "" : card.image.alt}
                    fill
                    sizes="20rem"
                    className="object-cover object-center"
                  />
                </div>
                <div className="bg-brand-bright px-2.5 pb-3 pt-4">
                  <p className="font-display text-lg font-extrabold uppercase leading-tight">
                    {card.label}
                  </p>
                  <p className="mt-1 font-body text-sm text-white/90">{card.caption}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
