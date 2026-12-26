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
  DEFAULT_BLOOM_SLOTS,
  FLOWERS,
  type AuraLevel,
  type BloomSlotId,
  type BloomSlotsMap,
  type ThemeMode,
} from "@/data/portfolio";

export type PulseTone = "flame" | "teal" | "amber";

interface PulseState {
  key: number;
  tone: PulseTone;
}

interface SiteContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  blueprintMode: boolean;
  toggleBlueprint: () => void;
  pulse: PulseState;
  triggerPulse: (tone?: PulseTone) => void;
  slots: BloomSlotsMap;
  setSlot: (slot: BloomSlotId, flowerId: number | null) => void;
  cycleSlot: (slot: BloomSlotId, dir?: 1 | -1) => void;
  resetSlots: () => void;
  auraLevel: AuraLevel;
  setAuraLevel: (level: AuraLevel) => void;
  curatorOpen: boolean;
  setCuratorOpen: (open: boolean) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const CYCLE_SEQUENCE: Array<number | null> = [
  ...FLOWERS.map((f) => f.id),
  null,
];

function parseStoredSlots(raw: string | null): BloomSlotsMap {
  if (!raw) return DEFAULT_BLOOM_SLOTS;
  try {
    const parsed = JSON.parse(raw) as Partial<Record<BloomSlotId, unknown>>;
    const normalize = (val: unknown, fallback: number | null): number | null => {
      if (val === null) return null;
      if (typeof val === "number" && val >= 1 && val <= FLOWERS.length) return val;
      return fallback;
    };
    return {
      hero: normalize(parsed.hero, DEFAULT_BLOOM_SLOTS.hero),
      work: normalize(parsed.work, DEFAULT_BLOOM_SLOTS.work),
      about: normalize(parsed.about, DEFAULT_BLOOM_SLOTS.about),
      footer: normalize(parsed.footer, DEFAULT_BLOOM_SLOTS.footer),
    };
  } catch {
    return DEFAULT_BLOOM_SLOTS;
  }
}

export function SiteProviders({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [pulse, setPulse] = useState<PulseState>({ key: 0, tone: "flame" });
  const [slots, setSlots] = useState<BloomSlotsMap>(DEFAULT_BLOOM_SLOTS);
  const [auraLevel, setAuraLevelState] = useState<AuraLevel>("soft");
  const [curatorOpen, setCuratorOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTheme = params.get("theme");
      const storedTheme = localStorage.getItem("hs-theme");
      if (urlTheme === "light" || urlTheme === "dark") {
        setThemeState(urlTheme);
      } else if (storedTheme === "light" || storedTheme === "dark") {
        setThemeState(storedTheme);
      }

      setSlots(parseStoredSlots(localStorage.getItem("hs-bloom-slots")));

      const storedAura = localStorage.getItem("hs-bloom-aura");
      if (storedAura === "soft" || storedAura === "rich" || storedAura === "off") {
        setAuraLevelState(storedAura);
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
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", theme);
    }
    try {
      localStorage.setItem("hs-theme", theme);
    } catch {
      // Ignore
    }
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("hs-bloom-slots", JSON.stringify(slots));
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
    document.documentElement.dataset.blueprint = blueprintMode ? "on" : "off";
  }, [blueprintMode, hydrated]);

  const triggerPulse = useCallback((tone: PulseTone = "flame") => {
    setPulse((prev) => ({ key: prev.key + 1, tone }));
  }, []);

  const toggleBlueprint = useCallback(() => {
    setBlueprintMode((prev) => {
      const next = !prev;
      setPulse((p) => ({ key: p.key + 1, tone: next ? "teal" : "amber" }));
      return next;
    });
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for CommandPalette & Shift+X for Blueprint mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "x") {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
          return;
        }
        e.preventDefault();
        toggleBlueprint();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleBlueprint]);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    triggerPulse(next === "light" ? "amber" : "flame");
  }, [triggerPulse]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      triggerPulse(next === "light" ? "amber" : "flame");
      return next;
    });
  }, [triggerPulse]);

  const setSlot = useCallback((slot: BloomSlotId, flowerId: number | null) => {
    setSlots((prev) => ({ ...prev, [slot]: flowerId }));
    triggerPulse("flame");
  }, [triggerPulse]);

  const cycleSlot = useCallback((slot: BloomSlotId, dir: 1 | -1 = 1) => {
    setSlots((prev) => {
      const current = prev[slot];
      const idx = CYCLE_SEQUENCE.indexOf(current);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx =
        (safeIdx + dir + CYCLE_SEQUENCE.length) % CYCLE_SEQUENCE.length;
      return { ...prev, [slot]: CYCLE_SEQUENCE[nextIdx] };
    });
    triggerPulse("amber");
  }, [triggerPulse]);

  const resetSlots = useCallback(() => {
    setSlots(DEFAULT_BLOOM_SLOTS);
    setAuraLevelState("soft");
  }, []);

  const setAuraLevel = useCallback((level: AuraLevel) => {
    setAuraLevelState(level);
  }, []);

  const value = useMemo<SiteContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      blueprintMode,
      toggleBlueprint,
      pulse,
      triggerPulse,
      slots,
      setSlot,
      cycleSlot,
      resetSlots,
      auraLevel,
      setAuraLevel,
      curatorOpen,
      setCuratorOpen,
      paletteOpen,
      setPaletteOpen,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      blueprintMode,
      toggleBlueprint,
      pulse,
      triggerPulse,
      slots,
      setSlot,
      cycleSlot,
      resetSlots,
      auraLevel,
      setAuraLevel,
      curatorOpen,
      paletteOpen,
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
