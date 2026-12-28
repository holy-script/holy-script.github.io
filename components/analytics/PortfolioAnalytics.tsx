"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  addSessionDwellMs,
  captureLandingRef,
  getActiveReaderLens,
  getActiveTheme,
  getPostHogClient,
  getReferrerHost,
  getViewportBucket,
  isTrackingDisabled,
  recordSessionPath,
  sendPortfolioEvent,
  setPostHogClient,
  trackIntent,
  type ClarityFn,
} from "@/lib/analytics";

const SCROLL_MILESTONES = [25, 50, 75, 100] as const;

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

function scheduleIdle(cb: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const w = window as IdleWindow;
  if (typeof w.requestIdleCallback === "function") {
    const id = w.requestIdleCallback(cb, { timeout: 2000 });
    return () => {
      if (typeof w.cancelIdleCallback === "function") w.cancelIdleCallback(id);
    };
  }
  const timer = window.setTimeout(cb, 1200);
  return () => window.clearTimeout(timer);
}

export function PortfolioAnalytics() {
  const pathname = usePathname() || "/";
  const initializedRef = useRef(false);
  const posthogLoadingRef = useRef(false);
  const activeRouteRef = useRef(pathname);
  const visibleSinceRef = useRef<number | null>(null);
  const accumulatedMsRef = useRef(0);
  const scrollFiredRef = useRef<Set<number>>(new Set());

  // Flush visible reading dwell time for the current route
  const flushDwell = (routeToFlush: string) => {
    if (isTrackingDisabled()) return;
    let delta = accumulatedMsRef.current;
    if (visibleSinceRef.current !== null) {
      delta += Math.max(0, Date.now() - visibleSinceRef.current);
      visibleSinceRef.current =
        document.visibilityState === "visible" ? Date.now() : null;
    }
    accumulatedMsRef.current = 0;

    if (delta >= 1000) {
      addSessionDwellMs(delta);
      const dwellSeconds = Math.round(delta / 1000);
      sendPortfolioEvent({
        type: "section_dwell",
        route: routeToFlush,
        dwellSeconds,
      });
    }
  };

  // Initial deferred boot: session state, optional cookieless PostHog, lifecycle & scroll listeners
  useEffect(() => {
    if (isTrackingDisabled()) return;

    const cancelIdle = scheduleIdle(() => {
      if (isTrackingDisabled()) return;

      initializedRef.current = true;
      const refTag = captureLandingRef();
      const params = new URLSearchParams(window.location.search);
      const currentPath = window.location.pathname || "/";
      recordSessionPath(currentPath);

      activeRouteRef.current = currentPath;
      scrollFiredRef.current = new Set();
      if (document.visibilityState === "visible") {
        visibleSinceRef.current = Date.now();
      }

      sendPortfolioEvent({
        type: "page_view",
        route: currentPath,
        refTag,
        referrerHost: getReferrerHost(),
        utmSource: params.get("utm_source"),
        utmMedium: params.get("utm_medium"),
        utmCampaign: params.get("utm_campaign"),
        viewport: getViewportBucket(),
        theme: getActiveTheme(),
        readerLens: getActiveReaderLens(),
      });

      // Layer 2: Optional cookieless PostHog Cloud (loaded strictly on idle & only if key is configured)
      const phKey = (process.env.NEXT_PUBLIC_POSTHOG_KEY || "").trim();
      if (phKey && !posthogLoadingRef.current && !getPostHogClient()) {
        posthogLoadingRef.current = true;
        const phHost =
          (process.env.NEXT_PUBLIC_POSTHOG_HOST || "").trim() ||
          "https://eu.i.posthog.com";
        const enableReplay =
          window.innerWidth >= 768 &&
          process.env.NEXT_PUBLIC_POSTHOG_REPLAY === "1";

        void import("posthog-js")
          .then((mod) => {
            if (isTrackingDisabled()) return;
            const posthog = mod.default;
            posthog.init(phKey, {
              api_host: phHost,
              ui_host: "https://eu.posthog.com",
              persistence: "memory",
              person_profiles: "never",
              capture_pageview: false,
              capture_pageleave: true,
              capture_dead_clicks: true,
              capture_performance: { web_vitals: true },
              capture_exceptions: true,
              autocapture: true,
              enable_heatmaps: true,
              disable_session_recording: !enableReplay,
              session_recording: {
                maskAllInputs: true,
                blockSelector: "[data-ph-no-capture]",
              },
            });
            setPostHogClient(posthog);
            posthog.capture("$pageview", {
              $current_url: window.location.href,
              route: currentPath,
              ref: refTag,
              theme: getActiveTheme(),
              reader_lens: getActiveReaderLens(),
            });
          })
          .catch(() => {
            // Silent failure if PostHog is blocked by an extension or network
          });
      }

      // Layer 3: Optional cookieless Microsoft Clarity heatmaps (Consent API v2 denied before script load)
      const clarityId = (process.env.NEXT_PUBLIC_CLARITY_ID || "").trim();
      if (
        /^[a-zA-Z0-9_-]{4,32}$/.test(clarityId) &&
        !document.querySelector('script[data-clarity-loader="true"]')
      ) {
        try {
          if (typeof window.clarity !== "function") {
            const stub: ClarityFn = (...args: unknown[]) => {
              (stub.q = stub.q || []).push(args);
            };
            stub.q = [];
            window.clarity = stub;
          }

          window.clarity("consentv2", {
            ad_Storage: "denied",
            analytics_Storage: "denied",
          });
          window.clarity("set", "theme", getActiveTheme());
          window.clarity("set", "reader_lens", getActiveReaderLens());
          if (refTag) {
            window.clarity("set", "ref", refTag);
          }

          const script = document.createElement("script");
          script.async = true;
          script.src = `https://www.clarity.ms/tag/${clarityId}`;
          script.setAttribute("data-clarity-loader", "true");
          document.head.appendChild(script);
        } catch {
          // Silent failure if Clarity is blocked or cannot be injected
        }
      }
    });

    // Visibility & pagehide dwell flushing
    const onVisibilityChange = () => {
      if (isTrackingDisabled() || !initializedRef.current) return;
      if (document.visibilityState === "hidden") {
        if (visibleSinceRef.current !== null) {
          accumulatedMsRef.current += Math.max(0, Date.now() - visibleSinceRef.current);
          visibleSinceRef.current = null;
        }
        flushDwell(activeRouteRef.current);
      } else {
        visibleSinceRef.current = Date.now();
      }
    };

    const onPageHide = () => {
      if (isTrackingDisabled() || !initializedRef.current) return;
      flushDwell(activeRouteRef.current);
    };

    // Lightweight throttled passive scroll depth tracking (25 / 50 / 75 / 100)
    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking || isTrackingDisabled() || !initializedRef.current) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        scrollTicking = false;
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
        for (const milestone of SCROLL_MILESTONES) {
          if (pct >= milestone && !scrollFiredRef.current.has(milestone)) {
            scrollFiredRef.current.add(milestone);
            sendPortfolioEvent({
              type: "scroll_depth",
              route: activeRouteRef.current,
              scrollDepth: milestone,
            });
          }
        }
      });
    };

    // Delegated click listener for Server Component links (skips elements marked data-analytics-handled)
    const onClick = (e: MouseEvent) => {
      if (isTrackingDisabled()) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor || anchor.closest("[data-analytics-handled='true']")) return;

      const href = anchor.getAttribute("href") || "";
      if (!href) return;

      if (href.includes("Palash_Johri_Resume.pdf")) {
        trackIntent("resume_download", { source: window.location.pathname });
      } else if (href.startsWith("https://github.com/")) {
        trackIntent("external_github", { href });
      } else if (href.includes("linkedin.com")) {
        trackIntent("external_linkedin", { href });
      } else if (href.includes("devpost.com")) {
        trackIntent("external_devpost", { href });
      } else if (href.startsWith("/work/") && href !== "/work/") {
        trackIntent("case_study_open", { slug: href.replace(/^\/work\/|\/$/g, "") });
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, { passive: true });

    return () => {
      cancelIdle();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Track App Router pathname transitions after initial boot
  useEffect(() => {
    if (!initializedRef.current || isTrackingDisabled()) return;
    if (pathname === activeRouteRef.current) return;

    flushDwell(activeRouteRef.current);

    activeRouteRef.current = pathname;
    scrollFiredRef.current = new Set();
    visibleSinceRef.current =
      document.visibilityState === "visible" ? Date.now() : null;

    const refTag = recordSessionPath(pathname).length ? captureLandingRef() : null;
    sendPortfolioEvent({
      type: "page_view",
      route: pathname,
      refTag,
      viewport: getViewportBucket(),
      theme: getActiveTheme(),
      readerLens: getActiveReaderLens(),
    });

    try {
      getPostHogClient()?.capture("$pageview", {
        $current_url: window.location.href,
        route: pathname,
        ref: refTag,
        theme: getActiveTheme(),
        reader_lens: getActiveReaderLens(),
      });
    } catch {
      // Silent failure
    }

    try {
      if (typeof window.clarity === "function") {
        window.clarity("set", "theme", getActiveTheme());
        window.clarity("set", "reader_lens", getActiveReaderLens());
        if (refTag) {
          window.clarity("set", "ref", refTag);
        }
      }
    } catch {
      // Silent failure
    }
  }, [pathname]);

  return null;
}
