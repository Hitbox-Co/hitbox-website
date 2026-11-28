"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { MENU_STATE_EVENT, openMobileMenu } from "@/components/layout/MobileNav";
import { MenuIcon } from "@/components/ui/Icons";
import { bottomTabs } from "@/data/navigation";
import { cn } from "@/lib/utils";

/**
 * App-style navigation for phones and tablets: a floating tab bar pinned to
 * the bottom of the screen in Apple's liquid glass material (see
 * .liquid-glass in globals.css), in the manner of the HitBox app. Icons sit over
 * short labels, the current page is picked out in brand blue, and the join
 * action is a raised disc in the centre. The last tab opens the full-screen
 * site menu, which carries every remaining page.
 *
 * Hidden from `lg` up, where the header carries the full navigation. The page
 * reserves room for it with `body` bottom padding in globals.css.
 */
export function BottomTabBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Mirror the menu's open state so the Menu tab can report it.
  useEffect(() => {
    const sync = (event: Event) => setMenuOpen((event as CustomEvent<boolean>).detail);
    window.addEventListener(MENU_STATE_EVENT, sync);
    return () => window.removeEventListener(MENU_STATE_EVENT, sync);
  }, []);

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-90 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 items-end liquid-glass rounded-[1.75rem] px-1.5 pb-1.5 pt-1">
        {bottomTabs.map((tab) => {
          if (tab.kind === "menu") {
            return (
              <li key="menu">
                <button
                  type="button"
                  onClick={openMobileMenu}
                  aria-haspopup="dialog"
                  aria-expanded={menuOpen}
                  className={cn(tabClass, menuOpen ? activeText : idleText)}
                >
                  <TabIcon active={menuOpen}>
                    <MenuIcon className="size-5" />
                  </TabIcon>
                  {tab.label}
                </button>
              </li>
            );
          }

          const Icon = tab.icon;
          const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);

          if (tab.featured) {
            return (
              <li key={tab.href} className="flex justify-center">
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(tabClass, "text-fg")}
                >
                  <span className="-mt-7 mb-0.5 liquid-glass-drop grid size-14 place-items-center rounded-full text-white transition-transform active:scale-95">
                    <Icon className="size-6" strokeWidth={2.25} />
                  </span>
                  {tab.label}
                </Link>
              </li>
            );
          }

          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(tabClass, active ? activeText : idleText)}
              >
                <TabIcon active={active}>
                  <Icon className="size-5" />
                </TabIcon>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const tabClass =
  "flex w-full flex-col items-center gap-0.5 py-1 font-display text-[10px] font-semibold tracking-normal transition-colors";
const activeText = "text-brand-bright light:text-brand";
const idleText = "text-fg/75 hover:text-fg";

/** Icon well: a soft brand pill behind the icon of the current tab. */
function TabIcon({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "grid h-8 w-12 place-items-center rounded-full transition-colors",
        active && "liquid-glass-lens",
      )}
    >
      {children}
    </span>
  );
}
