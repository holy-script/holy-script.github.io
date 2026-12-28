import { FLOWERS, type BloomSlotId } from "@/data/portfolio";

export type VibeId = "twilight-cove" | "sea-mist";

export type ElementCategory = "palash" | "coastal" | "divider";

export interface DecorativeAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  label: string;
  category: ElementCategory;
  note: string;
}

export const COASTAL_ASSETS: DecorativeAsset[] = [
  {
    id: "palash-coastal-bouquet",
    src: "/assets/coastal/palash-coastal-bouquet.webp",
    width: 611,
    height: 865,
    label: "Palash & Eucalyptus",
    category: "palash",
    note: "Burnt-orange Palash flame blossom paired with cool eucalyptus & sea-lavender.",
  },
  {
    id: "palash-sea-sprig",
    src: "/assets/coastal/palash-sea-sprig.webp",
    width: 637,
    height: 662,
    label: "Palash & Sea-Glass",
    category: "palash",
    note: "Vibrant burnt-orange Palash blossoms resting beside aqua sea-glass and eucalyptus.",
  },
  {
    id: "palash-twilight-bloom",
    src: "/assets/coastal/palash-twilight-bloom.webp",
    width: 900,
    height: 568,
    label: "Palash Twilight Bloom",
    category: "palash",
    note: "Horizontal cluster of sunlit vermilion-orange Palash flowers with misty sage stems.",
  },
  {
    id: "sea-glass-stack",
    src: "/assets/coastal/sea-glass-stack.webp",
    width: 552,
    height: 540,
    label: "Sea-Glass Stack",
    category: "coastal",
    note: "Frosted aqua & seafoam sea-glass pebbles with brushed brass ring.",
  },
  {
    id: "nautilus-porcelain",
    src: "/assets/coastal/nautilus-porcelain.webp",
    width: 746,
    height: 602,
    label: "Porcelain Nautilus",
    category: "coastal",
    note: "Matte porcelain nautilus shell with subtle pearlescent sky-blue sheen.",
  },
  {
    id: "eucalyptus-oats",
    src: "/assets/coastal/eucalyptus-oats.webp",
    width: 617,
    height: 873,
    label: "Eucalyptus & Sea Oats",
    category: "coastal",
    note: "Misty blue-green coastal eucalyptus intertwined with silvery-beige sea oats.",
  },
  {
    id: "palm-frond",
    src: "/assets/coastal/palm-frond.webp",
    width: 630,
    height: 960,
    label: "Coastal Palm Frond",
    category: "coastal",
    note: "Arching coastal palm frond in misty sage green and ocean blue-green.",
  },
  {
    id: "driftwood-arc",
    src: "/assets/coastal/driftwood-arc.webp",
    width: 960,
    height: 300,
    label: "Driftwood Arc",
    category: "coastal",
    note: "Sun-bleached silver-grey coastal driftwood branch in a horizontal arc.",
  },
  {
    id: "scallop-pearl",
    src: "/assets/coastal/scallop-pearl.webp",
    width: 738,
    height: 627,
    label: "Scallop Pearl Shell",
    category: "coastal",
    note: "Ribbed scallop shell with iridescent mother-of-pearl seafoam sheen.",
  },
  {
    id: "caustic-ribbon",
    src: "/assets/coastal/caustic-ribbon.webp",
    width: 960,
    height: 540,
    label: "Ocean Caustic Ribbon",
    category: "divider",
    note: "Wide sunlit ocean water-caustic horizontal section divider.",
  },
  {
    id: "tide-mist-wash",
    src: "/assets/coastal/tide-mist-wash.webp",
    width: 680,
    height: 604,
    label: "Tide Mist Wash",
    category: "divider",
    note: "Translucent coastal indigo and sea-glass aqua watercolor mist backdrop.",
  },
  {
    id: "salt-linen-wash",
    src: "/assets/coastal/salt-linen-wash.webp",
    width: 680,
    height: 583,
    label: "Salt Linen Wash",
    category: "divider",
    note: "Muted warm sand-stone and pale sage watercolor texture for light mode.",
  },
  {
    id: "twilight-indigo-wash",
    src: "/assets/coastal/twilight-indigo-wash.webp",
    width: 680,
    height: 660,
    label: "Twilight Indigo Wash",
    category: "divider",
    note: "Deep ocean indigo and faint sunset coral watercolor mist for dark mode.",
  },
];

export const PALASH_CYCLE_POOL: string[] = [
  "palash-coastal-bouquet",
  "palash-sea-sprig",
  "palash-twilight-bloom",
  "palash-02",
  "palash-03",
  "palash-04",
  "palash-05",
  "palash-06",
  "palash-07",
  "palash-08",
  "palash-09",
  "palash-10",
];

export const COASTAL_CYCLE_POOL: string[] = [
  "sea-glass-stack",
  "nautilus-porcelain",
  "eucalyptus-oats",
  "palm-frond",
  "driftwood-arc",
  "scallop-pearl",
];

export const PALASH_ASSETS: DecorativeAsset[] = FLOWERS.map((f) => ({
  id: `palash-${String(f.id).padStart(2, "0")}`,
  src: f.src,
  width: f.width,
  height: f.height,
  label: f.label,
  category: "palash" as const,
  note: `Palash cutout #${String(f.id).padStart(2, "0")}`,
}));

export const DECORATIVE_ASSETS: DecorativeAsset[] = [
  ...COASTAL_ASSETS,
  ...PALASH_ASSETS,
];

export type DecorativeSlotMap = Record<BloomSlotId, string>;

export interface VibePreset {
  id: VibeId;
  label: string;
  shortLabel: string;
  tagline: string;
  scheme: "dark" | "light";
  defaultSlots: DecorativeSlotMap;
  swatches: {
    bg: string;
    surface: string;
    ink: string;
    flame: string;
    teal: string;
    ocean: string;
    amber: string;
  };
}

export const VIBE_ORDER: VibeId[] = ["twilight-cove", "sea-mist"];

export const VIBES: Record<VibeId, VibePreset> = {
  "twilight-cove": {
    id: "twilight-cove",
    label: "Twilight Cove",
    shortLabel: "Cove",
    tagline: "Blue-hour indigo dark with soft coral sunset warmth.",
    scheme: "dark",
    defaultSlots: {
      hero: "palash-coastal-bouquet",
      work: "palash-04",
      about: "palash-07",
      footer: "nautilus-porcelain",
    },
    swatches: {
      bg: "#0c1322",
      surface: "#141e33",
      ink: "#eef3fb",
      flame: "#ff7a4f",
      teal: "#5eead4",
      ocean: "#7dd3fc",
      amber: "#ffc078",
    },
  },
  "sea-mist": {
    id: "sea-mist",
    label: "Sea Mist",
    shortLabel: "Mist",
    tagline: "Airy salt-air linen light with soft sunlit sea-glass cards.",
    scheme: "light",
    defaultSlots: {
      hero: "palash-coastal-bouquet",
      work: "palash-04",
      about: "palash-07",
      footer: "sea-glass-stack",
    },
    swatches: {
      bg: "#dde5e3",
      surface: "#e7eeec",
      ink: "#0d1f2a",
      flame: "#a32c08",
      teal: "#075953",
      ocean: "#045987",
      amber: "#7d3a06",
    },
  },
};

export const DEFAULT_VIBE: VibeId = "twilight-cove";

export function isVibeId(val: unknown): val is VibeId {
  return val === "twilight-cove" || val === "sea-mist";
}

export function resolveVibeFromParams(
  vibeParam: string | null,
  themeParam: string | null
): VibeId | null {
  if (isVibeId(vibeParam)) return vibeParam;
  if (themeParam === "light") return "sea-mist";
  if (themeParam === "dark") return "twilight-cove";
  return null;
}

export function findDecorativeAsset(id: string | null): DecorativeAsset | null {
  if (!id) return null;
  return DECORATIVE_ASSETS.find((a) => a.id === id) ?? null;
}
