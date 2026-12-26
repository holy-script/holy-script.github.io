"use client";

import { useEffect, useState } from "react";

const FABRIC_API_BASE =
  process.env.NEXT_PUBLIC_FABRIC_API_URL || "https://fabric-one-sage.vercel.app";

interface AvailabilityState {
  status: string;
  label: string;
  tone: "teal" | "amber";
}

function computeIstFallback(): AvailabilityState {
  try {
    const hourStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false,
    }).format(new Date());
    const hour = Number(hourStr);
    const isQuiet = hour >= 23 || hour < 8;
    if (isQuiet) {
      return {
        status: "quiet",
        label: "Quiet Hours (IST) · Replies morning",
        tone: "amber",
      };
    }
    return {
      status: "online",
      label: "Active (IST) · Usually replies quickly",
      tone: "teal",
    };
  } catch {
    return {
      status: "online",
      label: "Available · Hyderabad (IST)",
      tone: "teal",
    };
  }
}

export function AvailabilityBadge() {
  const [state, setState] = useState<AvailabilityState>({
    status: "online",
    label: "Available · Hyderabad (IST)",
    tone: "teal",
  });

  useEffect(() => {
    let active = true;
    const fallback = computeIstFallback();
    setState(fallback);

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3500);

    fetch(`${FABRIC_API_BASE.replace(/\/+$/, "")}/api/public/availability`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { status?: string; label?: string } | null) => {
        if (!active || !data?.label) return;
        setState({
          status: data.status || "online",
          label: data.label,
          tone: data.status === "quiet" || data.status === "busy" ? "amber" : "teal",
        });
      })
      .catch(() => {
        // Silently keep IST fallback so no console errors or failed UX
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const dotClass = state.tone === "amber" ? "bg-[var(--amber)]" : "bg-[var(--teal)]";
  const textClass = state.tone === "amber" ? "text-[var(--amber)]" : "text-[var(--teal)]";

  return (
    <div
      data-availability-badge="true"
      className="inline-flex items-center gap-2 px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] self-start"
    >
      <span className={`w-2 h-2 rounded-full shrink-0 ${dotClass}`} aria-hidden="true" />
      <span className={`font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-wide ${textClass}`}>
        {state.label}
      </span>
    </div>
  );
}
