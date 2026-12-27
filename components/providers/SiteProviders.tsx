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
import { type ThemeMode } from "@/data/portfolio";
import {
  DEFAULT_VIBE,
  VIBES,
  isVibeId,
  resolveVibeFromParams,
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
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  pulse: PulseState;
  triggerPulse: (tone?: PulseTone) => void;
  readerLens: ReaderLens;
  setReaderLens: (lens: ReaderLens) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  contactOpen: boolean;
  setContactOpen: (open: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProviders({ children }: { children: ReactNode }) {
  const [vibe, setVibeState] = useState<VibeId>(DEFAULT_VIBE);
  const [readerLens, setReaderLensState] = useState<ReaderLens>("overview");
  const [pulse, setPulse] = useState<PulseState>({ key: 0, tone: "teal" });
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

      setVibeState(nextVibe);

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
    root.dataset.surface = "glass";
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", theme);
    }
    try {
      localStorage.setItem("hs-vibe", vibe);
      localStorage.setItem("hs-theme", theme);
    } catch {
      // Ignore
    }
  }, [vibe, theme, hydrated]);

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

  const setTheme = useCallback(
    (next: ThemeMode) => {
      setVibeState(next === "light" ? "sea-mist" : "twilight-cove");
      triggerPulse(next === "light" ? "amber" : "teal");
    },
    [triggerPulse]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const setReaderLens = useCallback((lens: ReaderLens) => {
    setReaderLensState(lens);
  }, []);

  const value = useMemo<SiteContextValue>(
    () => ({
      vibe,
      theme,
      setTheme,
      toggleTheme,
      pulse,
      triggerPulse,
      readerLens,
      setReaderLens,
      paletteOpen,
      setPaletteOpen,
      contactOpen,
      setContactOpen,
    }),
    [
      vibe,
      theme,
      setTheme,
      toggleTheme,
      pulse,
      triggerPulse,
      readerLens,
      setReaderLens,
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
