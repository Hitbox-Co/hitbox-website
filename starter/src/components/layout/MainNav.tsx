"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { primaryNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Desktop navigation, centred in the header bar. Every link carries a
 *  short rule beneath it; the current page is picked out in brand blue. */
export function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary">
      <ul className="flex items-center justify-center gap-1 xl:gap-3">
        {primaryNav.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative block px-2.5 py-3 font-display text-[11px] font-normal uppercase tracking-[0.04em] transition-colors xl:text-xs",
                  active ? "text-brand-bright light:text-brand" : "text-fg/75 hover:text-fg",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-2 bottom-1 h-0.5 transition-colors duration-200",
                    active ? "bg-brand-bright light:bg-fg" : "bg-fg/70",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
