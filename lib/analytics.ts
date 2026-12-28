export const FABRIC_API_BASE =
  process.env.NEXT_PUBLIC_FABRIC_API_URL || "https://fabric-hq.vercel.app";

export type IntentAction =
  | "resume_download"
  | "contact_live_open"
  | "contact_live_submit"
  | "email_copy"
  | "case_study_open"
  | "reader_lens_switch"
  | "external_github"
  | "external_linkedin"
  | "external_devpost"
  | "lab_demo_interact";

export type ViewportBucket = "mobile" | "tablet" | "desktop";

export interface SessionContext {
  refTag: string | null;
  dwellSeconds: number;
  pathHistory: string[];
}

export interface PortfolioEventPayload {
  type: "page_view" | "section_dwell" | "scroll_depth" | "intent";
  route: string;
  action?: IntentAction;
  dwellSeconds?: number;
  scrollDepth?: 25 | 50 | 75 | 100;
  refTag?: string | null;
  referrerHost?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  viewport?: ViewportBucket;
  theme?: string;
  readerLens?: string;
  meta?: Record<string, string | number | boolean | null>;
}

interface PostHogLike {
  capture: (eventName: string, properties?: Record<string, unknown>) => void;
}

export type ClarityFn = ((...args: unknown[]) => void) & {
  q?: unknown[][];
};

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

const SESSION_KEYS = {
  noTrack: "hs_no_track",
  refTag: "hs_ref_tag",
  pathHistory: "hs_path_history",
  sessionStart: "hs_session_start_ms",
  dwellMs: "hs_session_dwell_ms",
} as const;

let posthogClient: PostHogLike | null = null;

export function setPostHogClient(client: PostHogLike | null): void {
  posthogClient = client;
}

export function getPostHogClient(): PostHogLike | null {
  return posthogClient;
}

export function isTrackingDisabled(): boolean {
  if (typeof window === "undefined") return true;

  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("no-track") === "1") {
      try {
        window.sessionStorage.setItem(SESSION_KEYS.noTrack, "1");
      } catch {
        // Ignore storage errors
      }
      return true;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEYS.noTrack) === "1") {
        return true;
      }
    } catch {
      // Ignore storage errors
    }

    if (typeof navigator !== "undefined" && navigator.webdriver === true) {
      return true;
    }

    const host = window.location.hostname.toLowerCase();
    if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") {
      return true;
    }
  } catch {
    return true;
  }

  return false;
}

export function getViewportBucket(): ViewportBucket {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

export function getActiveTheme(): string {
  if (typeof document === "undefined") return "twilight-cove";
  return document.documentElement.dataset.vibe || "twilight-cove";
}

export function getActiveReaderLens(): string {
  if (typeof window === "undefined") return "overview";
  try {
    const stored = window.localStorage.getItem("hs-reader-lens");
    if (stored === "technical" || stored === "overview") return stored;
  } catch {
    // Ignore storage errors
  }
  return "overview";
}

export function captureLandingRef(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref")?.trim();
    if (ref) {
      const clean = ref.slice(0, 64);
      window.sessionStorage.setItem(SESSION_KEYS.refTag, clean);
      return clean;
    }
    return window.sessionStorage.getItem(SESSION_KEYS.refTag);
  } catch {
    return null;
  }
}

export function recordSessionPath(pathname: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEYS.pathHistory);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    const list = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
    if (list[list.length - 1] !== pathname) {
      list.push(pathname);
    }
    const trimmed = list.slice(-5);
    window.sessionStorage.setItem(SESSION_KEYS.pathHistory, JSON.stringify(trimmed));
    if (!window.sessionStorage.getItem(SESSION_KEYS.sessionStart)) {
      window.sessionStorage.setItem(SESSION_KEYS.sessionStart, String(Date.now()));
    }
    return trimmed;
  } catch {
    return [pathname];
  }
}

export function addSessionDwellMs(deltaMs: number): number {
  if (typeof window === "undefined" || deltaMs <= 0) return 0;
  try {
    const prev = Number(window.sessionStorage.getItem(SESSION_KEYS.dwellMs) || "0");
    const next = (Number.isFinite(prev) ? prev : 0) + deltaMs;
    window.sessionStorage.setItem(SESSION_KEYS.dwellMs, String(Math.round(next)));
    return Math.round(next / 1000);
  } catch {
    return 0;
  }
}

export function getSessionContext(): SessionContext {
  if (typeof window === "undefined") {
    return { refTag: null, dwellSeconds: 0, pathHistory: [] };
  }
  try {
    const refTag = window.sessionStorage.getItem(SESSION_KEYS.refTag) || null;
    const rawHistory = window.sessionStorage.getItem(SESSION_KEYS.pathHistory);
    const parsed = rawHistory ? (JSON.parse(rawHistory) as unknown) : [];
    const pathHistory = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string").slice(-5)
      : [];
    const storedDwellMs = Number(window.sessionStorage.getItem(SESSION_KEYS.dwellMs) || "0");
    const startMs = Number(window.sessionStorage.getItem(SESSION_KEYS.sessionStart) || "0");
    const fallbackMs =
      startMs > 0 && Number.isFinite(startMs) ? Math.max(0, Date.now() - startMs) : 0;
    const dwellSeconds = Math.round(
      (Number.isFinite(storedDwellMs) && storedDwellMs > 0 ? storedDwellMs : fallbackMs) / 1000
    );
    return { refTag, dwellSeconds, pathHistory };
  } catch {
    return { refTag: null, dwellSeconds: 0, pathHistory: [] };
  }
}

export function getReferrerHost(): string | null {
  if (typeof document === "undefined" || !document.referrer) return null;
  try {
    const refUrl = new URL(document.referrer);
    if (refUrl.hostname === window.location.hostname) return null;
    return refUrl.hostname.slice(0, 120);
  } catch {
    return null;
  }
}

export function sendPortfolioEvent(payload: PortfolioEventPayload): void {
  if (isTrackingDisabled()) return;

  try {
    const endpoint = `${FABRIC_API_BASE.replace(/\/+$/, "")}/api/public/event`;
    const body = JSON.stringify({
      ...payload,
      viewport: payload.viewport || getViewportBucket(),
      theme: payload.theme || getActiveTheme(),
      readerLens: payload.readerLens || getActiveReaderLens(),
      refTag: payload.refTag ?? getSessionContext().refTag,
      ts: Date.now(),
    });

    if (typeof fetch === "function") {
      void fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
        mode: "cors",
        credentials: "omit",
      }).catch(() => undefined);
    } else if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon(endpoint, blob);
    }
  } catch {
    // Silent failure: blocked or offline analytics must never break UI or log console errors
  }
}

export function trackIntent(
  action: IntentAction,
  meta?: Record<string, string | number | boolean | null>
): void {
  if (isTrackingDisabled()) return;

  const route = typeof window !== "undefined" ? window.location.pathname : "/";
  sendPortfolioEvent({
    type: "intent",
    route,
    action,
    meta,
  });

  try {
    posthogClient?.capture(action, {
      route,
      ref: getSessionContext().refTag,
      theme: getActiveTheme(),
      reader_lens: getActiveReaderLens(),
      ...(meta || {}),
    });
  } catch {
    // Silent failure
  }

  try {
    if (typeof window !== "undefined") {
      window.clarity?.("event", action);
    }
  } catch {
    // Silent failure if Clarity is blocked or absent
  }
}
