/**
 * Key art for the poster rail on the home page.
 *
 * The posters carry their own typography, so the rail renders them clean —
 * no overlaid titles or labels. `alt` describes each piece for screen readers
 * and is the only copy attached to a tile.
 */
export type WorldTile = {
  id: string;
  image: { src: string; alt: string };
};

export const worldPosters: WorldTile[] = [
  {
    id: "bix-stadium",
    image: {
      src: "/worlds/bix-stadium.jpg",
      alt: "HitBox key art: Bix in a football kit resting a boot on the ball in a floodlit stadium.",
    },
  },
  {
    id: "bix-all-stars",
    image: {
      src: "/worlds/bix-all-stars.jpg",
      alt: "HitBox key art: Bix All Stars first anniversary poster with the full cast of Bix characters.",
    },
  },
  {
    id: "bix-bubble-rumble",
    image: {
      src: "/worlds/bix-bubble-rumble.jpg",
      alt: "HitBox key art: Bix Bubble Rumble poster with Bix characters inside bubbles above floating islands.",
    },
  },
  {
    id: "bix-dual-sides",
    image: {
      src: "/worlds/bix-dual-sides.jpg",
      alt: "HitBox key art: Bix Dual Sides poster with two suited Bix figures against a split red and black backdrop.",
    },
  },
];

/**
 * The "Our worlds" rail on the home page. Unlike the posters above, this art
 * is clean, so each tile carries its own overlaid category and title.
 */
export type WorldCard = WorldTile & {
  category: string;
  title: string;
};

export const worldCards: WorldCard[] = [
  {
    id: "power-play",
    category: "Football",
    title: "Power Play",
    image: {
      src: "/home/worlds/power-play.jpg",
      alt: "Bix in a black and blue kit with a boot on the ball in a floodlit stadium, the scoreboard reading 1-0.",
    },
  },
  {
    id: "next-level",
    category: "Gaming",
    title: "Next Level",
    image: {
      src: "/home/worlds/next-level.jpg",
      alt: "Bix in headphones holding a controller in a neon arcade lined with retro cabinets.",
    },
  },
  {
    id: "court-culture",
    category: "Volleyball",
    title: "Court Culture",
    image: {
      src: "/home/worlds/court-culture.jpg",
      alt: "Bix leaping for a volleyball on a neon-lit sand court while two players look on.",
    },
  },
  {
    id: "pulse-weekender",
    category: "Music",
    title: "Pulse Weekender",
    image: {
      src: "/home/worlds/pulse-weekender.jpg",
      alt: "Bix in headphones throwing a peace sign at the front of a cheering festival crowd under laser lights.",
    },
  },
  {
    id: "dual-sides",
    category: "Culture",
    title: "Dual Sides",
    image: {
      src: "/worlds/bix-dual-sides.jpg",
      alt: "Two suited Bix figures against a split red and black backdrop.",
    },
  },
];
