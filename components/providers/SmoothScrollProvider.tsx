"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useSite } from "@/components/providers/SiteProviders";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: { offset?: number; duration?: number; immediate?: boolean }
  ) => void;
  getLenis: () => Lenis | null;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  getLenis: () => null,
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { paletteOpen, curatorOpen, contactOpen } = useSite();
  const lenisRef = useRef<Lenis | null>(null);
  const lastPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mqDesktopFine = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let cleanup: (() => void) | null = null;

    const setup = () => {
      if (cleanup) {
        cleanup();
        cleanup = null;
      }

      const shouldEnableLenis = mqDesktopFine.matches && !mqReduced.matches;
      if (!shouldEnableLenis) {
        lenisRef.current = null;
        document.documentElement.classList.remove("lenis", "lenis-smooth");
        return;
      }

      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.09,
        wheelMultiplier: 0.95,
      });
      lenisRef.current = lenis;
      document.documentElement.classList.add("lenis", "lenis-smooth");

      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        lenis.off("scroll", onScroll);
        gsap.ticker.remove(onTick);
        lenis.destroy();
        if (lenisRef.current === lenis) {
          lenisRef.current = null;
        }
        document.documentElement.classList.remove("lenis", "lenis-smooth");
      };
    };

    setup();

    const onMediaChange = () => setup();
    mqDesktopFine.addEventListener("change", onMediaChange);
    mqReduced.addEventListener("change", onMediaChange);

    return () => {
      mqDesktopFine.removeEventListener("change", onMediaChange);
      mqReduced.removeEventListener("change", onMediaChange);
      if (cleanup) cleanup();
    };
  }, []);

  // Pause Lenis cleanly when modal dialogs or floating contact sheet are open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paletteOpen || curatorOpen || contactOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [paletteOpen, curatorOpen, contactOpen]);

  // Reset scroll cleanly on route navigation (preserve hash anchors) & refresh ScrollTrigger
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isInitial = lastPathnameRef.current === null;
    const changed = !isInitial && lastPathnameRef.current !== pathname;
    lastPathnameRef.current = pathname;

    if (changed) {
      const hash = window.location.hash;
      const lenis = lenisRef.current;
      if (hash) {
        const el = document.querySelector(hash) as HTMLElement | null;
        if (el) {
          if (lenis) lenis.scrollTo(el, { immediate: true });
          else el.scrollIntoView();
        }
      } else {
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
      }
    }

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  const scrollTo = useCallback<SmoothScrollContextValue["scrollTo"]>((target, options) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, {
        offset: options?.offset ?? 0,
        duration: options?.duration ?? 0.75,
        immediate: options?.immediate ?? false,
      });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({
        top: target + (options?.offset ?? 0),
        behavior: options?.immediate ? "auto" : "smooth",
      });
      return;
    }

    const el =
      typeof target === "string" ? (document.querySelector(target) as HTMLElement | null) : target;
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0);
      window.scrollTo({
        top,
        behavior: options?.immediate ? "auto" : "smooth",
      });
    }
  }, []);

  const getLenis = useCallback(() => lenisRef.current, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, getLenis }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
