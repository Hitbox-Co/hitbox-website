"use client";

import { useId, useState } from "react";

import type { Step } from "@/types";
import { cn } from "@/lib/utils";

type StepPanelsProps = {
  steps: Step[];
  className?: string;
  /** Which step is open on first paint. */
  defaultOpen?: number;
};

/**
 * Expanding panels for the claim lifecycle.
 *
 * From `lg` up this is the horizontal layout: closed panels shrink to a 142px
 * rail with the label rotated to read bottom-to-top, and the open panel takes
 * the remaining width. Below `lg` the same panels stack into a vertical
 * accordion, because a rotated rail has nowhere to go on a phone.
 *
 * Width is animated through `flex-grow` rather than `width` — it is a unitless
 * number, so it interpolates without needing a measured pixel target for the
 * open state. Height on mobile uses the `grid-template-rows: 0fr → 1fr` trick,
 * which animates a collapse without hardcoding a max-height.
 *
 * Exactly one panel is open at a time, so each header is a disclosure button
 * whose `aria-expanded` stays truthful at both breakpoints.
 */
export function StepPanels({ steps, className, defaultOpen = 0 }: StepPanelsProps) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();

  return (
    <div className={cn("flex flex-col gap-3 lg:h-[23rem] lg:flex-row", className)}>
      {steps.map((step, index) => {
        const active = index === open;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-tab-${index}`;
        const number = String(index + 1).padStart(2, "0");

        return (
          <div
            key={step.title}
            className={cn(
              "relative flex flex-col overflow-hidden rounded-card ring-1",
              "transition-[flex-grow,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              // Same basis for every panel; only the grow factor moves.
              "lg:basis-[142px]",
              active
                ? "bg-ink-soft ring-brand lg:grow"
                : "bg-ink-soft ring-fg/10 hover:ring-fg/25 lg:grow-0",
            )}
          >
            {/* Header: a row on mobile, the rotated rail on desktop. It fades
                out once open, since the panel body then repeats the title. */}
            <button
              id={buttonId}
              type="button"
              aria-expanded={active}
              aria-controls={panelId}
              onClick={() => setOpen(index)}
              className={cn(
                "relative z-10 flex w-full cursor-pointer items-center gap-4 p-5 text-left",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright",
                // Label sits bottom-left of the rail, matching the reference.
                "lg:absolute lg:inset-0 lg:w-[142px] lg:flex-col lg:items-center lg:justify-end lg:gap-0 lg:p-0 lg:pb-[5.25rem]",
                "lg:transition-opacity lg:duration-300 motion-reduce:lg:transition-none",
                active && "lg:pointer-events-none lg:opacity-0",
              )}
            >
              {/* Desktop rail: the step number pinned top-left and a plus disc
                  at the foot, with the rotated label standing above it. */}
              <span
                aria-hidden
                className="font-heading absolute left-4 top-6 hidden text-2xl leading-none text-brand-bright lg:block"
              >
                {number}
              </span>
              <span
                aria-hidden
                className="absolute bottom-5 left-1/2 hidden size-9 -translate-x-1/2 place-items-center rounded-full bg-brand font-display text-base text-white lg:grid"
              >
                +
              </span>

              {/* The small badge is the mobile stand-in for that numeral. */}
              <span className="font-display text-sm font-extrabold text-brand-bright lg:hidden">
                {number}
              </span>
              <span className="relative z-10 font-display text-base font-semibold uppercase text-fg lg:rotate-180 lg:font-heading lg:text-[1.6rem] lg:max-h-40 lg:normal-case lg:leading-[0.95] lg:[writing-mode:vertical-rl]">
                {step.title}
              </span>
            </button>

            {/* Body. Mobile collapses it by row height; desktop cross-fades it
                over the rail. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                "lg:absolute lg:inset-0 lg:block lg:transition-opacity lg:duration-300",
                active
                  ? "grid-rows-[1fr] lg:opacity-100 lg:delay-100"
                  : "grid-rows-[0fr] lg:pointer-events-none lg:opacity-0",
              )}
            >
              <div className="overflow-hidden lg:h-full lg:overflow-y-auto">
                <div className="flex h-full flex-col px-5 pb-6 lg:p-8">
                  <span className="font-heading text-3xl leading-none text-brand-bright lg:text-4xl">
                    {number}
                  </span>

                  <h3 className="font-heading mt-3 text-xl normal-case lg:mt-5 lg:text-[2rem]">{step.title}</h3>

                  {step.body ? (
                    <p className="mt-3 max-w-md font-body text-base leading-relaxed text-fg/85 lg:mt-4 lg:text-lg">
                      {step.body}
                    </p>
                  ) : null}

                  {step.points?.length ? (
                    <ul className="mt-5 flex flex-col gap-2">
                      {step.points.map((point) => (
                        <li key={point} className="flex gap-3 font-body text-sm text-muted">
                          <span
                            aria-hidden
                            className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <span aria-hidden className="mt-auto hidden h-[3px] w-24 bg-brand pt-0 lg:block" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
