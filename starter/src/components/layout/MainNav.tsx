"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { primaryNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Desktop navigation, left-aligned after the logo in the white header pill. The current page is
 *  picked out in violet. */
export function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary">
      <ul className="flex items-center justify-start gap-0 xl:gap-[22px]">
        {primaryNav.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative block whitespace-nowrap px-1 py-3 xl:px-1 font-display text-[10px] xl:text-[11px] font-medium uppercase tracking-[0.04em] transition-colors xl:text-xs",
                  active ? "text-[#6a3fe0]" : "text-[#0a1230] hover:text-[#6a3fe0]",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
