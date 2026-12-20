"use client";

import { useEffect, useRef, useState } from "react";

interface JuicyMeterProps {
  label: string;
  valueText: string;
  percent: number;
  detail?: string;
  plain?: boolean;
}

function resolveThresholdColor(percent: number): string {
  if (percent >= 50) return "var(--teal)";
  if (percent >= 25) return "var(--amber)";
  return "var(--flame)";
}

/**
 * Tactile "Game Juice" telemetry bar (Pebbles / @mii_misan inspired):
 * 0.75s eased primary fill, 0.4s delayed trailing ghost bar highlighting deltas,
 * subtle flash + micro horizontal impulse on value change, and threshold coloring.
 */
export function JuicyMeter({
  label,
  valueText,
  percent,
  detail,
  plain = false,
}: JuicyMeterProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const [nudgeKey, setNudgeKey] = useState(0);
  const [flash, setFlash] = useState(false);
  const prevPercent = useRef(clamped);

  useEffect(() => {
    if (prevPercent.current !== clamped) {
      prevPercent.current = clamped;
      if (!plain) {
        setNudgeKey((k) => k + 1);
        setFlash(true);
        const timer = setTimeout(() => setFlash(false), 360);
        return () => clearTimeout(timer);
      }
    }
  }, [clamped, plain]);

  const fillColor = plain ? "var(--muted)" : resolveThresholdColor(clamped);

  return (
    <div
      key={plain ? "plain" : nudgeKey}
      className={`p-3.5 sm:p-4 bg-[var(--surface)] flex flex-col justify-between gap-2 ${
        !plain && nudgeKey > 0 ? "juicy-nudge" : ""
      }`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
          {label}
        </span>
        <span
          className="font-mono-tech text-base sm:text-lg font-bold tracking-tight transition-colors duration-200"
          style={{ color: flash ? "var(--ink)" : fillColor }}
        >
          {valueText}
        </span>
      </div>

      {/* Bar Track */}
      <div className="relative h-2 w-full bg-[var(--inset)] border border-[var(--grid)] overflow-hidden">
        {!plain && (
          <div
            aria-hidden="true"
            className="juicy-ghost-bar absolute inset-y-0 left-0 opacity-45"
            style={{
              width: `${clamped}%`,
              backgroundColor: "var(--amber)",
            }}
          />
        )}
        <div
          className={`${plain ? "" : "juicy-primary-bar"} relative z-10 h-full`}
          style={{
            width: `${clamped}%`,
            backgroundColor: fillColor,
            filter: flash ? "brightness(1.35)" : "none",
          }}
        />
      </div>

      {detail && (
        <p className="font-mono-tech text-[10px] text-[var(--muted)] leading-snug">
          {detail}
        </p>
      )}
    </div>
  );
}
