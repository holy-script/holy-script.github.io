"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { JuicyMeter } from "@/components/interactive/JuicyMeter";

export function GameJuiceSandbox() {
  const [val, setVal] = useState(76);

  return (
    <section className="border border-[var(--grid)] bg-[var(--surface)] flex flex-col">
      <div className="px-4 py-3 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            LAB-03 // GAME-JUICE TELEMETRY SANDBOX
          </span>
          <h2 className="font-display text-xl text-[var(--ink)]">
            Plain Bar vs. Juiced Feedback (Trailing Ghost + Impulse + Thresholds)
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "Boost 92%", v: 92 },
            { label: "Mid 42%", v: 42 },
            { label: "Crit 18%", v: 18 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setVal(preset.v)}
              className="tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)]"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setVal(Math.floor(12 + Math.random() * 86))}
            className="tactile-btn font-mono-tech text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 min-h-[32px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1"
          >
            <Zap className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            <span>Randomize</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[var(--grid)]">
        <div className="bg-[var(--surface)] p-2">
          <div className="px-3.5 pt-2 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            WITHOUT JUICE (LINEAR SNAP)
          </div>
          <JuicyMeter
            plain
            label="Plain Progress Bar"
            valueText={`${val}%`}
            percent={val}
            detail="No easing, no trailing ghost delta, no threshold shift."
          />
        </div>

        <div className="bg-[var(--surface)] p-2">
          <div className="px-3.5 pt-2 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--teal)]">
            WITH GAME JUICE (0.75S EASE + 0.4S GHOST + NUDGE)
          </div>
          <JuicyMeter
            label="Juiced Telemetry Bar"
            valueText={`${val}%`}
            percent={val}
            detail="Thresholds: >=50% Teal · 25–49% Amber · <25% Vermilion."
          />
        </div>
      </div>
    </section>
  );
}
