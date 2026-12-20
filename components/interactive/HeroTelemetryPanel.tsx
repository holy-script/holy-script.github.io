"use client";

import { useMemo, useState } from "react";
import { HOME_JUICY_KPIS, TERMINAL_TABS } from "@/data/portfolio";
import { JuicyMeter } from "@/components/interactive/JuicyMeter";

export function HeroTelemetryPanel() {
  const [activeTabId, setActiveTabId] = useState<string>(TERMINAL_TABS[0].id);

  const activeTerminal = useMemo(
    () => TERMINAL_TABS.find((t) => t.id === activeTabId) ?? TERMINAL_TABS[0],
    [activeTabId]
  );

  return (
    <div className="border border-[var(--grid)] bg-[var(--grid)] grid grid-cols-1 lg:grid-cols-12 gap-[1px]">
      {/* CLI Stream (5 cols) */}
      <div className="lg:col-span-5 bg-[var(--inset)] flex flex-col justify-between">
        <div>
          <div className="px-4 py-2 border-b border-[var(--grid)] bg-[var(--bg)] flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] text-[var(--muted)]">
              palash@holyscript:~
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--teal)] uppercase tracking-wider">
              [VERIFIED]
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Live system telemetry commands"
            className="grid grid-cols-3 border-b border-[var(--grid)] bg-[var(--grid)] gap-[1px]"
          >
            {TERMINAL_TABS.map((tab) => {
              const selected = tab.id === activeTerminal.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`terminal-tab font-mono-tech text-[11px] uppercase tracking-wider py-2 px-2 min-h-[36px] transition-colors ${
                    selected
                      ? "bg-[var(--surface)] text-[var(--flame)] font-bold"
                      : "bg-[var(--inset)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 font-mono-tech text-xs space-y-2.5 leading-relaxed">
            <div className="text-[var(--ink)]">
              <span className="text-[var(--flame)] mr-1.5">$</span>
              <span>{activeTerminal.command}</span>
            </div>
            {activeTerminal.lines.map((line) => (
              <div
                key={line.text}
                className={
                  line.tone === "teal"
                    ? "text-[var(--teal)]"
                    : line.tone === "amber"
                      ? "text-[var(--amber)]"
                      : line.tone === "flame"
                        ? "text-[var(--flame)]"
                        : "text-[var(--muted)]"
                }
              >
                <span className="mr-1.5 opacity-80">{line.prefix}</span>
                <span>{line.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 py-2 border-t border-[var(--grid)] bg-[var(--bg)] flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
          <span>{activeTerminal.footerLeft}</span>
          <span className="text-[var(--teal)]">{activeTerminal.footerRight}</span>
        </div>
      </div>

      {/* Game-Juice KPI Grid (7 cols) */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 bg-[var(--grid)] gap-[1px]">
        {HOME_JUICY_KPIS.map((kpi) => (
          <JuicyMeter
            key={kpi.id}
            label={kpi.label}
            valueText={kpi.valueText}
            percent={kpi.percent}
            detail={kpi.detail}
          />
        ))}
      </div>
    </div>
  );
}
