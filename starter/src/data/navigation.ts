import type { FooterGroup, NavLink } from "@/types";
import { HomeIcon, LayersIcon, PlusIcon, SparkIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

/** Header navigation, in the order given by the build sheet. */
export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  // Parked, not deleted — likely coming back to the header later. The page and
  // its footer link both stay live in the meantime.
  // { label: "How It Works", href: "/how-it-works" },
  { label: "Collectors", href: "/for-collectors" },
  { label: "Artists & Creators", href: "/for-artists" },
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** The two conversion actions, pinned to the right of the header. */
export const headerActions = {
  // `shortLabel` is the phone header pill, where the full label does not fit.
  secondary: { label: "Work With HitBox", shortLabel: "Work With Us", href: "/work-with-hitbox" },
  primary: { label: "Join Waitlist", href: "/join-waitlist" },
} as const;

/**
 * App-style tab bar pinned to the bottom of the screen below the desktop
 * breakpoint. The `menu` tab opens the full-screen site menu; a `featured`
 * link renders as the raised centre button.
 */
export type BottomTab =
  | { kind: "link"; label: string; href: string; icon: typeof HomeIcon; featured?: boolean }
  | { kind: "menu"; label: string };

export const bottomTabs: BottomTab[] = [
  { kind: "link", label: "Home", href: "/", icon: HomeIcon },
  { kind: "link", label: "Collectors", href: "/for-collectors", icon: LayersIcon },
  { kind: "link", label: "Join", href: "/join-waitlist", icon: PlusIcon, featured: true },
  { kind: "link", label: "Artists", href: "/for-artists", icon: SparkIcon },
  { kind: "menu", label: "Menu" },
];

export const footerGroups: FooterGroup[] = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "For Collectors", href: "/for-collectors" },
      { label: "For Artists & Creators", href: "/for-artists" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Use", href: "/legal/terms" },
      { label: "Accessibility", href: "/legal/accessibility" },
    ],
  },
  {
    heading: "Community",
    links: [
      ...site.social.map((item) => ({ label: item.label, href: item.href })),
    ],
  },
];
