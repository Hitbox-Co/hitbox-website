/** Shared domain types. */

export type NavLink = {
  label: string;
  href: string;
};

export type FooterGroup = {
  heading: string;
  links: NavLink[];
};

/** A titled block of copy used in feature grids throughout the site. */
export type Feature = {
  title: string;
  body: string;
};

/** One stage in a sequential flow (claim lifecycle, partnership process). */
export type Step = {
  title: string;
  body?: string;
  /** Bullet points shown under the step body. */
  points?: string[];
  /** Optional artwork shown in the open panel. */
  image?: ImageAsset;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqCategory = {
  heading: string;
  items: FaqItem[];
};

/** Shape of a collectible tile in the account preview. Structure only — the
 *  preview renders placeholder entries, never real artists or products. */
export type CollectiblePlaceholder = {
  id: string;
  name: string;
  /** Key art for the slot. Falls back to a labelled placeholder when absent. */
  image?: { src: string; alt: string };
  collection: string;
  claimDate: string;
  edition?: string;
  status: string;
};

/** A store badge in the app download band. Mock only — the app has not been
 *  released, so the badges carry copy and a platform but no link. */
export type StoreBadge = {
  platform: "ios" | "android";
  /** Small first line, e.g. "Download on the". */
  caption: string;
  /** Store name, set larger underneath. */
  label: string;
};

/** An image used on the page, with the alt text that describes it. */
export type ImageAsset = {
  src: string;
  alt: string;
};

/** A wide image banner with a headline laid over its left edge. */
export type FeatureBannerItem = {
  title: string;
  body: string;
  image: ImageAsset;
};

/**
 * A card in the home page campaign rail. Artwork that already carries its own
 * typography is shown clean; a card without `image` is set as type instead.
 */
export type CampaignCard = {
  id: string;
  image?: ImageAsset;
  /** Type-only cards: big headline, sub-headline, tagline and a status line. */
  headline?: string;
  subheadline?: string;
  tagline?: string;
  status?: string;
};

/** A card in the trending-collectibles strip (sample data for the preview). */
export type CollectibleCard = {
  id: string;
  name: string;
  studio: string;
  price: string;
  points: string;
  rarity: string;
  image: ImageAsset;
};
