"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  type AuraLevel,
  type BloomSlotId,
  type ThemeMode,
} from "@/data/portfolio";
import {
  DEFAULT_VIBE,
  SLOT_DECORATIVE_OPTIONS,
  VIBE_ORDER,
  VIBES,
  isElementsMode,
  isSurfaceStyle,
  isVibeId,
  resolveSlotsForMode,
  resolveVibeFromParams,
  type DecorativeSlotMap,
  type ElementsMode,
  type SurfaceStyle,
  type VibeId,
} from "@/data/vibes";

export type PulseTone = "flame" | "teal" | "amber";
export type ReaderLens = "overview" | "technical";

interface PulseState {
  key: number;
  tone: PulseTone;
}

interface SiteContextValue {
  vibe: VibeId;
  setVibe: (vibe: VibeId, applyDefaults?: boolean) => void;
  cycleVibe: () => void;
  surface: SurfaceStyle;
  setSurface: (surface: SurfaceStyle) => void;
  elementsMode: ElementsMode;
  setElementsMode: (mode: ElementsMode) => void;
  showDivider: boolean;
  setShowDivider: (show: boolean) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  pulse: PulseState;
  triggerPulse: (tone?: PulseTone) => void;
  slots: DecorativeSlotMap;
  setSlot: (slot: BloomSlotId, assetId: string | null) => void;
  cycleSlot: (slot: BloomSlotId, dir?: 1 | -1) => void;
  resetVibe: () => void;
  resetSlots: () => void;
  auraLevel: AuraLevel;
  setAuraLevel: (level: AuraLevel) => void;
  readerLens: ReaderLens;
  setReaderLens: (lens: ReaderLens) => void;
  curatorOpen: boolean;
  setCuratorOpen: (open: boolean) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  contactOpen: boolean;
  setContactOpen: (open: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const CYCLE_SEQUENCE: Array<string | null> = [
  ...SLOT_DECORATIVE_OPTIONS.map((a) => a.id),
  null,
];

function normalizeSlotValue(val: unknown, fallback: string | null): string | null {
  if (val === null) return null;
  if (typeof val === "number") {
    const id = `palash-${String(val).padStart(2, "0")}`;
    return CYCLE_SEQUENCE.includes(id) ? id : fallback;
  }
  if (typeof val === "string" && CYCLE_SEQUENCE.includes(val)) {
    return val;
  }
  return fallback;
}

function parseStoredSlots(raw: string | null, fallback: DecorativeSlotMap): DecorativeSlotMap {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as Partial<Record<BloomSlotId, unknown>>;
    return {
      hero: normalizeSlotValue(parsed.hero, fallback.hero),
      work: normalizeSlotValue(parsed.work, fallback.work),
      about: normalizeSlotValue(parsed.about, fallback.about),
      footer: normalizeSlotValue(parsed.footer, fallback.footer),
    };
  } catch {
    return fallback;
  }
}

export function SiteProviders({ children }: { children: ReactNode }) {
  const [vibe, setVibeState] = useState<VibeId>(DEFAULT_VIBE);
  const [surface, setSurfaceState] = useState<SurfaceStyle>(VIBES[DEFAULT_VIBE].defaultSurface);
  const [elementsMode, setElementsModeState] = useState<ElementsMode>(
    VIBES[DEFAULT_VIBE].defaultElements
  );
  const [showDivider, setShowDividerState] = useState<boolean>(VIBES[DEFAULT_VIBE].showDivider);
  const [slots, setSlots] = useState<DecorativeSlotMap>(VIBES[DEFAULT_VIBE].defaultSlots);
  const [auraLevel, setAuraLevelState] = useState<AuraLevel>("soft");
  const [readerLens, setReaderLensState] = useState<ReaderLens>("overview");
  const [pulse, setPulse] = useState<PulseState>({ key: 0, tone: "teal" });
  const [curatorOpen, setCuratorOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const theme: ThemeMode = VIBES[vibe].scheme;

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlVibe = resolveVibeFromParams(params.get("vibe"), params.get("theme"));
      const storedVibe = localStorage.getItem("hs-vibe");
      const nextVibe: VibeId = urlVibe
        ? urlVibe
        : isVibeId(storedVibe)
        ? storedVibe
        : DEFAULT_VIBE;

      const preset = VIBES[nextVibe];
      setVibeState(nextVibe);

      const urlSurface = params.get("surface");
      const storedSurface = localStorage.getItem("hs-surface");
      if (isSurfaceStyle(urlSurface)) {
        setSurfaceState(urlSurface);
      } else if (!urlVibe && isSurfaceStyle(storedSurface)) {
        setSurfaceState(storedSurface);
      } else {
        setSurfaceState(preset.defaultSurface);
      }

      const urlElements = params.get("elements");
      const storedElements = localStorage.getItem("hs-elements");
      let nextElements: ElementsMode = preset.defaultElements;
      if (isElementsMode(urlElements)) {
        nextElements = urlElements;
      } else if (!urlVibe && isElementsMode(storedElements)) {
        nextElements = storedElements;
      }
      setElementsModeState(nextElements);

      const urlDivider = params.get("divider");
      const storedDivider = localStorage.getItem("hs-divider");
      if (urlDivider === "0" || urlDivider === "off") {
        setShowDividerState(false);
      } else if (urlDivider === "1" || urlDivider === "on") {
        setShowDividerState(true);
      } else if (!urlVibe && (storedDivider === "0" || storedDivider === "1")) {
        setShowDividerState(storedDivider === "1");
      } else {
        setShowDividerState(nextElements === "minimal" ? false : preset.showDivider);
      }

      if (urlVibe || urlElements) {
        setSlots(resolveSlotsForMode(nextVibe, nextElements));
      } else {
        const storedSlots = localStorage.getItem("hs-decor-slots");
        setSlots(parseStoredSlots(storedSlots, resolveSlotsForMode(nextVibe, nextElements)));
      }

      const storedAura = localStorage.getItem("hs-bloom-aura");
      if (storedAura === "soft" || storedAura === "rich" || storedAura === "off") {
        setAuraLevelState(storedAura);
      }

      const urlLens = params.get("lens");
      const storedLens = localStorage.getItem("hs-reader-lens");
      if (urlLens === "technical" || urlLens === "overview") {
        setReaderLensState(urlLens);
      } else if (storedLens === "technical" || storedLens === "overview") {
        setReaderLensState(storedLens);
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.dataset.vibe = vibe;
    root.dataset.theme = theme;
    root.dataset.surface = surface;
    root.dataset.elements = elementsMode;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", theme);
    }
    try {
      localStorage.setItem("hs-vibe", vibe);
      localStorage.setItem("hs-theme", theme);
      localStorage.setItem("hs-surface", surface);
      localStorage.setItem("hs-elements", elementsMode);
      localStorage.setItem("hs-divider", showDivider ? "1" : "0");
    } catch {
      // Ignore
    }
  }, [vibe, theme, surface, elementsMode, showDivider, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("hs-decor-slots", JSON.stringify(slots));
    } catch {
      // Ignore
    }
  }, [slots, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("hs-bloom-aura", auraLevel);
    } catch {
      // Ignore
    }
  }, [auraLevel, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("hs-reader-lens", readerLens);
    } catch {
      // Ignore
    }
  }, [readerLens, hydrated]);

  const triggerPulse = useCallback((tone: PulseTone = "teal") => {
    setPulse((prev) => ({ key: prev.key + 1, tone }));
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for CommandPalette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setVibe = useCallback(
    (next: VibeId, applyDefaults = true) => {
      setVibeState(next);
      const preset = VIBES[next];
      if (applyDefaults) {
        setSurfaceState(preset.defaultSurface);
        setElementsModeState(preset.defaultElements);
        setShowDividerState(preset.showDivider);
        setSlots({ ...preset.defaultSlots });
      }
      triggerPulse(preset.scheme === "light" ? "amber" : next === "ember-wood" ? "flame" : "teal");
    },
    [triggerPulse]
  );

  const cycleVibe = useCallback(() => {
    const idx = VIBE_ORDER.indexOf(vibe);
    const next = VIBE_ORDER[(idx + 1) % VIBE_ORDER.length];
    setVibe(next, true);
  }, [vibe, setVibe]);

  const setSurface = useCallback(
    (next: SurfaceStyle) => {
      setSurfaceState(next);
      triggerPulse("teal");
    },
    [triggerPulse]
  );

  const setElementsMode = useCallback(
    (next: ElementsMode) => {
      setElementsModeState(next);
      setSlots(resolveSlotsForMode(vibe, next));
      setShowDividerState(next === "minimal" ? false : next !== "palash-only");
      triggerPulse(next === "palash-only" ? "flame" : "teal");
    },
    [vibe, triggerPulse]
  );

  const setShowDivider = useCallback((show: boolean) => {
    setShowDividerState(show);
  }, []);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      setVibe(next === "light" ? "sea-mist" : "twilight-cove", true);
    },
    [setVibe]
  );

  const toggleTheme = useCallback(() => {
    setVibe(theme === "dark" ? "sea-mist" : "twilight-cove", true);
  }, [theme, setVibe]);

  const setSlot = useCallback(
    (slot: BloomSlotId, assetId: string | null) => {
      setSlots((prev) => ({ ...prev, [slot]: assetId }));
      if (elementsMode === "minimal" && assetId !== null) {
        setElementsModeState("coastal-mix");
      }
      triggerPulse("flame");
    },
    [elementsMode, triggerPulse]
  );

  const cycleSlot = useCallback(
    (slot: BloomSlotId, dir: 1 | -1 = 1) => {
      setSlots((prev) => {
        const current = prev[slot];
        const idx = CYCLE_SEQUENCE.indexOf(current);
        const safeIdx = idx === -1 ? 0 : idx;
        const nextIdx =
          (safeIdx + dir + CYCLE_SEQUENCE.length) % CYCLE_SEQUENCE.length;
        return { ...prev, [slot]: CYCLE_SEQUENCE[nextIdx] };
      });
      if (elementsMode === "minimal") {
        setElementsModeState("coastal-mix");
      }
      triggerPulse("amber");
    },
    [elementsMode, triggerPulse]
  );

  const resetVibe = useCallback(() => {
    const preset = VIBES[DEFAULT_VIBE];
    setVibeState(DEFAULT_VIBE);
    setSurfaceState(preset.defaultSurface);
    setElementsModeState(preset.defaultElements);
    setShowDividerState(preset.showDivider);
    setSlots({ ...preset.defaultSlots });
    setAuraLevelState("soft");
    triggerPulse("teal");
  }, [triggerPulse]);

  const resetSlots = resetVibe;

  const setAuraLevel = useCallback((level: AuraLevel) => {
    setAuraLevelState(level);
  }, []);

  const setReaderLens = useCallback((lens: ReaderLens) => {
    setReaderLensState(lens);
  }, []);

  const value = useMemo<SiteContextValue>(
    () => ({
      vibe,
      setVibe,
      cycleVibe,
      surface,
      setSurface,
      elementsMode,
      setElementsMode,
      showDivider,
      setShowDivider,
      theme,
      setTheme,
      toggleTheme,
      pulse,
      triggerPulse,
      slots,
      setSlot,
      cycleSlot,
      resetVibe,
      resetSlots,
      auraLevel,
      setAuraLevel,
      readerLens,
      setReaderLens,
      curatorOpen,
      setCuratorOpen,
      paletteOpen,
      setPaletteOpen,
      contactOpen,
      setContactOpen,
    }),
    [
      vibe,
      setVibe,
      cycleVibe,
      surface,
      setSurface,
      elementsMode,
      setElementsMode,
      showDivider,
      setShowDivider,
      theme,
      setTheme,
      toggleTheme,
      pulse,
      triggerPulse,
      slots,
      setSlot,
      cycleSlot,
      resetVibe,
      resetSlots,
      auraLevel,
      setAuraLevel,
      readerLens,
      setReaderLens,
      curatorOpen,
      paletteOpen,
      contactOpen,
    ]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside <SiteProviders>");
  }
  return ctx;
}
