import {
  AccountIcon,
  CampaignIcon,
  ControlsIcon,
  CubeIcon,
  LayersIcon,
  LoopIcon,
  ScanIcon,
  SparkIcon,
  UnlockIcon,
} from "@/components/ui/Icons";
import type {
  CampaignCard,
  CollectibleCard,
  Feature,
  FeatureBannerItem,
  Step,
} from "@/types";

export const hero = {
  heading: "A new way to collect.",
  body: "HitBox brings physical collectibles to life through connected digital experiences that continue long after the moment you collect them.",
  primary: { label: "Join Waitlist", href: "/join-waitlist" },
  secondary: { label: "See How It Works", href: "/how-it-works" },
  textLink: { label: "Work With HitBox", href: "/work-with-hitbox" },
} as const;

export const whatIsHitBox = {
  heading: "What is HitBox?",
  body: "HitBox is a platform that connects physical collectibles with digital experiences. By scanning and claiming a collectible, collectors can organize their collectibles into digital collections and unlock exclusive digital experiences and rewards.",
  image: {
    src: "/home/what-is-hitbox.webp",
    alt: "An anime HitBox figure in headphones and a red ZNXX tee skating a HitBox deck through a neon circuit-board room, a glowing HitBox sign behind him.",
  },
};

export const whatIsHitBoxFeatures: (Feature & { icon: typeof CubeIcon })[] = [
  {
    icon: CubeIcon,
    title: "Physical collectibles",
    body: "Physical products that connect to the HitBox platform.",
  },
  {
    icon: LayersIcon,
    title: "Digital collections",
    body: "Claimed collectibles are automatically organized into collections inside the user's account.",
  },
  {
    icon: ScanIcon,
    title: "Digital claiming",
    body: "Collectors can claim supported collectibles to their HitBox account.",
  },
  {
    icon: SparkIcon,
    title: "Exclusive experiences & rewards",
    body: "Each collectible can unlock experiences and rewards created specifically for that release.",
  },
];

export const claimSteps: Step[] = [
  {
    title: "Receive or purchase",
    body: "Receive a HitBox collectible.",
    image: {
      src: "/home/collectibles/cosmic-ray-robot.jpg",
      alt: "Iridescent Cosmic Ray-04 retro robot figure floating against a pink backdrop.",
    },
  },
  {
    title: "Scan",
    body: "Scan or tap the collectible with a compatible mobile device.",
    image: {
      src: "/home/collectibles/znxx-cap.jpg",
      alt: "Black cap with red stitching, embroidered with the white ZNXX logo and an anime pin on the brim.",
    },
  },
  {
    title: "Claim",
    body: "Associate the collectible with your HitBox account.",
    image: {
      src: "/home/collectibles/znxx-tee.jpg",
      alt: "Black tee printed with a red and white anime figure in headphones under the ZNXX logo.",
    },
  },
  {
    title: "Save to collection",
    body: "The collectible is automatically added to the appropriate collection.",
    image: {
      src: "/home/collectibles/chrome-city-jersey.jpg",
      alt: "Navy Chrome City 78 jersey with chrome lettering, floating against a mint backdrop.",
    },
  },
  {
    title: "Unlock the experience",
    body: "Access the exclusive experiences and rewards connected to the collectible.",
    image: {
      src: "/merch/hitbox-jersey-mono.jpg",
      alt: "Black and white mesh jersey with the HitBox Collectibles star logo across the chest.",
    },
  },
];

export const whyCollect: (Feature & { icon: typeof CubeIcon })[] = [
  {
    icon: LayersIcon,
    title: "Build digital collections",
    body: "Organize claimed collectibles into digital collections.",
  },
  {
    icon: ScanIcon,
    title: "Claim your collectibles",
    body: "Associate supported collectibles with your account.",
  },
  {
    icon: UnlockIcon,
    title: "Exclusive experiences",
    body: "Unlock content and rewards connected to each collectible.",
  },
  {
    icon: AccountIcon,
    title: "Everything in one place",
    body: "Manage all claimed collectibles from one account.",
  },
];

export const whyCreate: (Feature & { icon: typeof CubeIcon })[] = [
  {
    icon: CubeIcon,
    title: "Connected merchandise",
    body: "Connect physical collectibles to digital experiences.",
  },
  {
    icon: LoopIcon,
    title: "Long-term engagement",
    body: "Continue engaging collectors after the physical product has been received.",
  },
  {
    icon: CampaignIcon,
    title: "Campaign support",
    body: "Build collectible experiences around albums, tours, events, product launches, or special releases.",
  },
  {
    icon: ControlsIcon,
    title: "Creative control",
    body: "Artists control the experience connected to their collectibles.",
  },
];

/* ------------------------------------------------------------------ banners */

export const collectBanner: FeatureBannerItem = {
  title: "Build digital collections",
  body: "Organize claimed collectibles into digital collections.",
  image: {
    src: "/home/banners/build-digital-collections.webp",
    alt: "A stack of black and red HitBox tees bursting apart in a storm of lightning, with more tees and a HitBox jersey flying out around it.",
  },
};

export const createBanner: FeatureBannerItem = {
  title: "Creative control",
  body: "Artists control the experience connected to their collectibles.",
  image: {
    src: "/home/banners/creative-control.webp",
    alt: "Three panels of athletes in HitBox gear: a skater in a graffiti bowl, a volleyball player mid-spike and a basketball player, with a fan of holographic player cards.",
  },
};

/* ---------------------------------------------------------------- campaigns */

export const campaigns: CampaignCard[] = [
  {
    id: "hit-wave",
    headline: "Hit Wave",
    subheadline: "Weekender",
    tagline: "Your next music moment",
    status: "Coming soon",
  },
  {
    id: "next-level",
    image: {
      src: "/home/campaigns/next-level.webp",
      alt: "Next Level — a new way to play: a fan and a teal-haired HitBox figure holding fans of trading cards at a gaming event.",
    },
  },
  {
    id: "blizz-retro-pop",
    image: {
      src: "/home/campaigns/blizz-retro-pop.webp",
      alt: "Blizz Retro Pop — your next music moment: a red and black anime HitBox figure posing with fans in HitBox tees at a concert.",
    },
  },
];

/* ------------------------------------------------------ collect, trade, own */

export const collectibleStrip = {
  title: "Collect. Trade. Own.",
  body: "Physical collectibles. Connected digital experiences.",
  link: { label: "About HitBox", href: "/about" },
};

export const collectibleCards: CollectibleCard[] = [
  {
    id: "znxx-tee",
    name: "Orbit — Lilac Edition",
    studio: "Studio Nova",
    price: "$185",
    points: "925 pts",
    rarity: "Rare",
    image: {
      src: "/home/collectibles/znxx-tee.jpg",
      alt: "Black tee printed with a red and white anime figure in headphones under the ZNXX logo.",
    },
  },
  {
    id: "chrome-city-jersey",
    name: "Orbit — Lilac Edition",
    studio: "Studio Nova",
    price: "$185",
    points: "925 pts",
    rarity: "Rare",
    image: {
      src: "/home/collectibles/chrome-city-jersey.jpg",
      alt: "Navy Chrome City 78 jersey with chrome lettering, floating against a mint backdrop.",
    },
  },
  {
    id: "cosmic-ray-robot",
    name: "Orbit — Lilac Edition",
    studio: "Studio Nova",
    price: "$185",
    points: "925 pts",
    rarity: "Rare",
    image: {
      src: "/home/collectibles/cosmic-ray-robot.jpg",
      alt: "Iridescent Cosmic Ray-04 retro robot figure floating against a pink backdrop.",
    },
  },
  {
    id: "znxx-cap",
    name: "Orbit — Lilac Edition",
    studio: "Studio Nova",
    price: "$185",
    points: "925 pts",
    rarity: "Rare",
    image: {
      src: "/home/collectibles/znxx-cap.jpg",
      alt: "Black cap with red stitching, embroidered with the white ZNXX logo and an anime pin on the brim.",
    },
  },
  {
    id: "hitbox-jersey-mono",
    name: "Orbit — Lilac Edition",
    studio: "Studio Nova",
    price: "$185",
    points: "925 pts",
    rarity: "Rare",
    image: {
      src: "/merch/hitbox-jersey-mono.jpg",
      alt: "Black and white mesh jersey with the HitBox Collectibles star logo across the chest.",
    },
  },
];
