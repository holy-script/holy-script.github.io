import { FLOWERS, type BloomSlotId } from "@/data/portfolio";

export type VibeId =
  | "deep-tide"
  | "sea-mist"
  | "twilight-cove"
  | "driftwood-linen"
  | "ember-wood";

export type SurfaceStyle = "glass" | "soft" | "crisp";

export type ElementsMode =
  | "coastal-mix"
  | "coastal-only"
  | "palash-only"
  | "minimal";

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
    id: "palm-frond",
    src: "/assets/coastal/palm-frond.webp",
    width: 802,
    height: 528,
    label: "Coastal Palm Frond",
    category: "coastal",
    note: "Arching tropical palm frond in misty sage and ocean blue-green.",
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
    id: "eucalyptus-oats",
    src: "/assets/coastal/eucalyptus-oats.webp",
    width: 556,
    height: 957,
    label: "Eucalyptus & Sea Oats",
    category: "coastal",
    note: "Misty blue-green eucalyptus intertwined with silvery sea-oat stems.",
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
    id: "driftwood-arc",
    src: "/assets/coastal/driftwood-arc.webp",
    width: 960,
    height: 274,
    label: "Driftwood Arc",
    category: "coastal",
    note: "Sun-bleached silver-grey driftwood curving gently across the margin.",
  },
  {
    id: "scallop-pearl",
    src: "/assets/coastal/scallop-pearl.webp",
    width: 748,
    height: 472,
    label: "Mother-of-Pearl Scallop",
    category: "coastal",
    note: "Ribbed scallop shell with cool ivory & pale sky-blue iridescence.",
  },
  {
    id: "tide-mist-wash",
    src: "/assets/coastal/tide-mist-wash.webp",
    width: 680,
    height: 599,
    label: "Tide Mist Wash",
    category: "coastal",
    note: "Painterly indigo & sea-glass aqua watercolor corner bloom.",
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

export const SLOT_DECORATIVE_OPTIONS: DecorativeAsset[] = DECORATIVE_ASSETS.filter(
  (a) => a.category !== "divider"
);

export type DecorativeSlotMap = Record<BloomSlotId, string | null>;

export interface VibePreset {
  id: VibeId;
  label: string;
  shortLabel: string;
  tagline: string;
  scheme: "dark" | "light";
  defaultSurface: SurfaceStyle;
  defaultElements: ElementsMode;
  defaultSlots: DecorativeSlotMap;
  showDivider: boolean;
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

export const VIBE_ORDER: VibeId[] = [
  "twilight-cove",
  "sea-mist",
  "deep-tide",
  "driftwood-linen",
  "ember-wood",
];

export const VIBES: Record<VibeId, VibePreset> = {
  "deep-tide": {
    id: "deep-tide",
    label: "Deep Tide",
    shortLabel: "Tide",
    tagline: "Cool coastal dark where warm Palash orange pops cleanly.",
    scheme: "dark",
    defaultSurface: "glass",
    defaultElements: "coastal-mix",
    defaultSlots: {
      hero: "palash-coastal-bouquet",
      work: "palm-frond",
      about: "eucalyptus-oats",
      footer: "sea-glass-stack",
    },
    showDivider: true,
    swatches: {
      bg: "#08131a",
      surface: "#0f202b",
      ink: "#edf6f9",
      flame: "#ff5b24",
      teal: "#38d9c4",
      ocean: "#38bdf8",
      amber: "#f6b26b",
    },
  },
  "sea-mist": {
    id: "sea-mist",
    label: "Sea Mist",
    shortLabel: "Mist",
    tagline: "Airy salt-air linen light with soft sunlit sea-glass cards.",
    scheme: "light",
    defaultSurface: "glass",
    defaultElements: "coastal-mix",
    defaultSlots: {
      hero: "palash-coastal-bouquet",
      work: "palash-04",
      about: "palash-07",
      footer: "sea-glass-stack",
    },
    showDivider: true,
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
  "twilight-cove": {
    id: "twilight-cove",
    label: "Twilight Cove",
    shortLabel: "Cove",
    tagline: "Blue-hour indigo dark with soft coral sunset warmth.",
    scheme: "dark",
    defaultSurface: "glass",
    defaultElements: "coastal-mix",
    defaultSlots: {
      hero: "palash-coastal-bouquet",
      work: "palash-04",
      about: "palash-07",
      footer: "nautilus-porcelain",
    },
    showDivider: true,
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
  "driftwood-linen": {
    id: "driftwood-linen",
    label: "Driftwood Linen",
    shortLabel: "Linen",
    tagline: "Sun-bleached beach neutral light — calm matte editorial feel.",
    scheme: "light",
    defaultSurface: "soft",
    defaultElements: "coastal-mix",
    defaultSlots: {
      hero: "palash-coastal-bouquet",
      work: "driftwood-arc",
      about: "sea-glass-stack",
      footer: "scallop-pearl",
    },
    showDivider: true,
    swatches: {
      bg: "#e7eceb",
      surface: "#f2f5f4",
      ink: "#1a262b",
      flame: "#cc3e12",
      teal: "#1d756f",
      ocean: "#2b7a94",
      amber: "#a35714",
    },
  },
  "ember-wood": {
    id: "ember-wood",
    label: "Ember Wood",
    shortLabel: "Ember",
    tagline: "Preserved Wave 8 warm dark instrument baseline for A/B comparison.",
    scheme: "dark",
    defaultSurface: "crisp",
    defaultElements: "palash-only",
    defaultSlots: {
      hero: "palash-01",
      work: "palash-04",
      about: "palash-07",
      footer: "palash-03",
    },
    showDivider: false,
    swatches: {
      bg: "#140f0d",
      surface: "#1d1512",
      ink: "#f8f2ec",
      flame: "#ff531a",
      teal: "#2dd4bf",
      ocean: "#2dd4bf",
      amber: "#ffb347",
    },
  },
};

export const SURFACE_OPTIONS: { id: SurfaceStyle; label: string; desc: string }[] = [
  { id: "glass", label: "Coastal Glass", desc: "Rounded frosted ocean cards with calm blur & hairline edges." },
  { id: "soft", label: "Soft Editorial", desc: "Gently rounded matte cards with subtle horizon shimmer." },
  { id: "crisp", label: "Crisp Grid", desc: "Sharp architectural corners from the Wave 8 baseline." },
];

export const ELEMENTS_MODE_OPTIONS: { id: ElementsMode; label: string; desc: string }[] = [
  { id: "coastal-mix", label: "Palash + Coastal", desc: "Burnt-orange Palash blossoms contrasted with cool coastal cutouts." },
  { id: "coastal-only", label: "Coastal Only", desc: "Pure sea-glass, eucalyptus, shells, palm fronds & driftwood." },
  { id: "palash-only", label: "Palash Only", desc: "Classic Wave 8 orange Palash floral cutouts only." },
  { id: "minimal", label: "Minimal", desc: "Hide decorative cutouts & dividers for pure typography." },
];

export const DEFAULT_VIBE: VibeId = "twilight-cove";

export const DEFAULT_COASTAL_ONLY_SLOTS: DecorativeSlotMap = {
  hero: "palm-frond",
  work: "sea-glass-stack",
  about: "eucalyptus-oats",
  footer: "nautilus-porcelain",
};

export const DEFAULT_PALASH_ONLY_SLOTS: DecorativeSlotMap = {
  hero: "palash-01",
  work: "palash-04",
  about: "palash-07",
  footer: "palash-03",
};

export function isVibeId(val: unknown): val is VibeId {
  return typeof val === "string" && VIBE_ORDER.includes(val as VibeId);
}

export function isSurfaceStyle(val: unknown): val is SurfaceStyle {
  return val === "glass" || val === "soft" || val === "crisp";
}

export function isElementsMode(val: unknown): val is ElementsMode {
  return (
    val === "coastal-mix" ||
    val === "coastal-only" ||
    val === "palash-only" ||
    val === "minimal"
  );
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

export function resolveSlotsForMode(
  vibe: VibeId,
  mode: ElementsMode
): DecorativeSlotMap {
  if (mode === "minimal") {
    return { hero: null, work: null, about: null, footer: null };
  }
  if (mode === "palash-only") {
    return { ...DEFAULT_PALASH_ONLY_SLOTS };
  }
  if (mode === "coastal-only") {
    return { ...DEFAULT_COASTAL_ONLY_SLOTS };
  }
  return { ...VIBES[vibe].defaultSlots };
}
