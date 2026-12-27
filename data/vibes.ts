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
    category: "coastal",
    note: "Burnt-orange Palash flame blossom paired with cool eucalyptus & sea-lavender.",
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
    id: "caustic-ribbon",
    src: "/assets/coastal/caustic-ribbon.webp",
    width: 960,
    height: 540,
    label: "Ocean Caustic Ribbon",
    category: "divider",
    note: "Wide sunlit ocean water-caustic horizontal section divider.",
  },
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
      bg: "#ebf3f5",
      surface: "#f5fafb",
      ink: "#0f2430",
      flame: "#ad310a",
      teal: "#0a6660",
      ocean: "#0369a1",
      amber: "#8f4408",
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
