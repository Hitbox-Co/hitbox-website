"use client";

import Image from "next/image";
import { Fragment } from "react";

import { LogoMark } from "@/components/brand/LogoMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { HeroSlide } from "@/data/hero-slides";
import { useCarousel } from "@/hooks/useCarousel";
import { cn } from "@/lib/utils";

type HeroCarouselProps = {
  slides: HeroSlide[];
};

/** Entrance stagger, in ms — see `.hero-rise` / `.hero-word` in globals.css. */
const EYEBROW_DELAY = 90;
const WORD_STEP = 65;

/**
 * Full-bleed key-art hero, styled after a game publisher's front page: the
 * artwork runs edge to edge under the header, the copy sits low-left over a
 * scrim. Paging is by the progress bars along the foot.
 *
 * Slides cross-fade, autoplay pauses on hover or keyboard focus, and the
 * progress bars double as pagination.
 */
export function HeroCarousel({ slides }: HeroCarouselProps) {
  const { index, goTo, setPaused } = useCarousel({ length: slides.length });

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative isolate flex min-h-[600px] w-full flex-col justify-end overflow-hidden bg-scrim sm:min-h-[640px] lg:h-[52.4vw] lg:min-h-[560px] lg:justify-end"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Key art */}
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== index}
          className={cn(
            // From lg the art starts under the header bar, so its top edge (the
            // HitBox wordmark on the featured slide) is never covered.
            "absolute inset-x-0 bottom-0 top-0 transition-opacity duration-700",
            i === index ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          {slide.image ? (
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-[72%_center] lg:object-top"
            />
          ) : (
            <>
              <div className={cn("absolute inset-0 bg-linear-to-br", slide.tone)} />
              <div className="halftone absolute inset-0 opacity-25 mix-blend-overlay" />
              <div className="poster-hatch absolute inset-0" />
              <div
                className="absolute -left-40 top-1/2 size-[46rem] -translate-y-1/2 rounded-full opacity-45 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in srgb, var(--color-brand-bright) 70%, transparent), transparent 70%)",
                }}
              />
              <LogoMark
                tone="onDark"
                className="absolute -right-24 top-1/2 h-[42rem] w-auto -translate-y-1/2 opacity-[9%] lg:right-2"
              />
            </>
          )}

          {/* Legibility scrims. On desktop only the left, under the copy, is
              darkened and the right half of the art stays at full strength.
              Phones stack copy over the art, so they get an even wash too. */}
          <div className="absolute inset-0 bg-linear-to-t from-scrim/80 to-transparent to-25%" />
          <div className="absolute inset-0 bg-linear-to-r from-scrim from-18% via-scrim/70 via-32% to-transparent to-55%" />
          <div className="absolute inset-0 bg-scrim/50 lg:hidden" />
        </div>
      ))}

      {/*
        Every slide shares one grid cell, so the section is always as tall as
        the tallest slide and paging never resizes the hero.
      */}
      <Container width="full" className="relative z-10 grid items-end pb-24 pt-40 sm:pb-28 lg:px-[9.5vw] lg:pb-[7vw] lg:pt-20">
        {slides.map((slide, i) => {
          const active = i === index;
          const words = slide.title.split(" ");
          // The headline drives the stagger; body and buttons follow it in.
          const bodyDelay = EYEBROW_DELAY + words.length * WORD_STEP + 90;

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 max-w-3xl self-end text-white transition-opacity lg:max-w-4xl lg:self-end",
                // The incoming slide appears at once and lets its children
                // animate in; only the outgoing one fades.
                active ? "opacity-100 duration-0" : "pointer-events-none opacity-0 duration-500",
              )}
            >
              <div
                className={cn("flex flex-wrap items-center gap-2.5", active && "hero-rise")}
                style={active ? { animationDelay: `${EYEBROW_DELAY}ms` } : undefined}
              >
                {slide.flags?.map((flag) => (
                  <span
                    key={flag}
                    className="inline-flex -skew-x-12 items-center bg-white px-2.5 py-1 font-display text-[11px] font-extrabold uppercase leading-none tracking-[0.08em] text-navy-deep"
                  >
                    <span className="skew-x-12">{flag}</span>
                  </span>
                ))}
                <span className="font-display text-xs font-extrabold uppercase tracking-[0.28em] text-white/85 sm:text-sm">
                  {slide.eyebrow}
                </span>
              </div>

              {/* Word by word, each rising from behind the line above it. */}
              <h1 className="mt-3 lg:max-w-[10.6em] text-[1.9rem] leading-[0.95] drop-shadow-[0_6px_30px_rgba(5,10,30,0.6)] sm:text-6xl lg:text-[min(4.6vw,5.2rem)]">
                {words.map((word, w) => (
                  <Fragment key={`${word}-${w}`}>
                    {/* A real space, so the heading still reads as words to
                        screen readers and still wraps between them. */}
                    {w > 0 ? " " : null}
                    <span className="hero-word">
                      <span
                        className={cn(active && "hero-word-in")}
                        style={
                          active
                            ? { animationDelay: `${EYEBROW_DELAY + w * WORD_STEP}ms` }
                            : undefined
                        }
                      >
                        {word}
                      </span>
                    </span>
                  </Fragment>
                ))}
              </h1>

              <p
                className={cn(
                  "mt-5 max-w-lg font-body text-sm leading-relaxed text-white/80 sm:text-base lg:mt-5 lg:max-w-md lg:text-sm",
                  active && "hero-rise",
                )}
                style={active ? { animationDelay: `${bodyDelay}ms` } : undefined}
              >
                {slide.body}
              </p>

              <div
                className={cn("mt-8 flex flex-wrap gap-4", active && "hero-rise")}
                style={active ? { animationDelay: `${bodyDelay + 110}ms` } : undefined}
              >
                <Button href={slide.primary.href} size="md">
                  {slide.primary.label}
                </Button>
                <Button href={slide.secondary.href} variant="onArt" size="md">
                  {slide.secondary.label}
                </Button>
              </div>
            </div>
          );
        })}
      </Container>

      {/* Pagination — only when there is more than one slide to page to */}
      {slides.length > 1 ? (
      <Container width="full" className="absolute inset-x-0 bottom-7 z-10 lg:px-[9.5vw]">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              role="tab"
              aria-selected={i === index}
              aria-label={slide.eyebrow}
              onClick={() => goTo(i)}
              className="group/dot h-1 max-w-16 flex-1 overflow-hidden bg-white/25"
            >
              <span
                className={cn(
                  "block h-full bg-white transition-all duration-300",
                  i === index ? "w-full" : "w-0 group-hover/dot:w-1/3",
                )}
              />
            </button>
          ))}
        </div>
      </Container>
      ) : null}

      {/* Accent rule along the right of the bottom edge */}
      <div aria-hidden className="absolute bottom-0 right-0 z-10 h-1 w-[55%] bg-brand" />
    </section>
  );
}

