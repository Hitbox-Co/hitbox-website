import type { StoreBadge } from "@/types";

/** Copy and assets for the app download band on the home page.
 *
 *  The HitBox app is not released, so nothing here links out: the store
 *  badges are static and the QR code is a stand-in image. Swap `qr.src` and
 *  give the badges real hrefs once the listings exist. */
export const appDownload = {
  pill: ["Collect", "Trade", "Own"],
  title: "Build your collection.",
  highlight: "Effortlessly.",
  body: "Start your collection with HitBox. Discover, collect and own exclusive collectibles from your favorite creators, artists and brands.",
  mockup: {
    // A bare screen capture; AppDownload draws the phone around it.
    src: "/app/hitbox-app-screen.png",
    width: 317,
    height: 692,
    alt: "The HitBox app Discover screen: a featured Ultra Rare drop, Cosmic Voyager #001 by Studio Nova at $480, category filters and a Trending now row of figures.",
  },
  mascot: {
    src: "/app/bix-gamer.webp",
    alt: "",
  },
  qr: {
    heading: "Scan to download",
    subheading: "Get the HitBox app",
    footer: "Available on iOS & Android",
    src: "/app/download-qr.png",
    alt: "Placeholder QR code standing in for the app download link.",
  },
} as const;

export const appStores: StoreBadge[] = [
  { platform: "ios", caption: "Download on the", label: "App Store" },
  { platform: "android", caption: "Get it on", label: "Google Play" },
];
