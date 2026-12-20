"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp, Flower2, Share2, Sparkles } from "lucide-react";
import {
  FLORA_MODES,
  FLOWERS,
  FONTS,
  THEMES,
  type FloraId,
  type FontId,
  type ThemeId,
} from "@/data/portfolio";

interface VariationStudioBarProps {
  theme: ThemeId;
  font: FontId;
  flora: FloraId;
  bloomIdx: number;
  onThemeChange: (theme: ThemeId) => void;
  onFontChange: (font: FontId) => void;
  onFloraChange: (flora: FloraId) => void;
  onCycleBloom: () => void;
  onCopyPresetUrl: () => void;
  presetCopied: boolean;
}

export function VariationStudioBar({
  theme,
  font,
  flora,
  bloomIdx,
  onThemeChange,
  onFontChange,
  onFloraChange,
  onCycleBloom,
  onCopyPresetUrl,
  presetCopied,
}: VariationStudioBarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const activeFlower = FLOWERS[bloomIdx] ?? FLOWERS[0];

  if (collapsed) {
    return (
      <aside
        aria-label="Design Variation Studio"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40"
      >
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="font-mono-tech text-[11px] uppercase tracking-wider px-3.5 py-2 min-h-[40px] bg-[var(--surface)] text-[var(--ink)] border border-[var(--grid-strong)] hover:border-[var(--flame)] flex items-center gap-2 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
          <span>Studio Controls</span>
          <ChevronUp className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Design Variation Studio"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-1rem)] lg:w-max max-w-[calc(100vw-1rem)] bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--grid-strong)]"
    >
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--grid)] bg-[var(--inset)]">
        <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
          <Sparkles className="w-3 h-3 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
          <span>VARIATION STUDIO // LIVE PLAYGROUND</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onCopyPresetUrl}
            className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 min-h-[28px] bg-[var(--surface)] border border-[var(--grid)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center gap-1.5 transition-colors"
          >
            {presetCopied ? (
              <>
                <Check className="w-3 h-3 text-[var(--teal)]" strokeWidth={2} aria-hidden="true" />
                <span className="text-[var(--teal)]">Copied URL</span>
              </>
            ) : (
              <>
                <Share2 className="w-3 h-3 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Share Preset</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Hide variation studio controls"
            className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 min-h-[28px] bg-[var(--surface)] border border-[var(--grid)] hover:border-[var(--grid-strong)] text-[var(--muted)] hover:text-[var(--ink)] flex items-center gap-1 transition-colors"
          >
            <span>Hide</span>
            <ChevronDown className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2.5 px-3 py-2 overflow-x-auto no-scrollbar">
        {/* Theme group */}
        <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Color theme">
          <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)] mr-1">
            Theme
          </span>
          {THEMES.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => onThemeChange(t.id)}
                className={`font-mono-tech text-[11px] px-2 py-1 min-h-[32px] border flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  active
                    ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--ink)]"
                    : "border-[var(--grid)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--grid-strong)]"
                }`}
              >
                <span
                  className="w-2.5 h-2.5 border border-[var(--grid-strong)] shrink-0"
                  style={{ backgroundColor: t.swatch }}
                  aria-hidden="true"
                />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="w-px h-5 bg-[var(--grid)] shrink-0" aria-hidden="true" />

        {/* Font group */}
        <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Display typography">
          <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)] mr-1">
            Font
          </span>
          {FONTS.map((f) => {
            const active = font === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => onFontChange(f.id)}
                className={`font-mono-tech text-[11px] px-2 py-1 min-h-[32px] border transition-colors whitespace-nowrap ${
                  active
                    ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--ink)]"
                    : "border-[var(--grid)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--grid-strong)]"
                }`}
              >
                {f.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="w-px h-5 bg-[var(--grid)] shrink-0" aria-hidden="true" />

        {/* Flora cohesion group */}
        <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Botanical cohesion style">
          <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)] mr-1">
            Flora
          </span>
          {FLORA_MODES.map((m) => {
            const active = flora === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => onFloraChange(m.id)}
                className={`font-mono-tech text-[11px] px-2 py-1 min-h-[32px] border transition-colors whitespace-nowrap ${
                  active
                    ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--ink)]"
                    : "border-[var(--grid)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--grid-strong)]"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="w-px h-5 bg-[var(--grid)] shrink-0" aria-hidden="true" />

        {/* Cycle Flower */}
        <button
          type="button"
          onClick={onCycleBloom}
          className="font-mono-tech text-[11px] px-2.5 py-1 min-h-[32px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--amber)] flex items-center gap-1.5 transition-colors shrink-0 whitespace-nowrap"
          title={`Active hero bloom: ${activeFlower.label}. Click to cycle 01–10.`}
        >
          <Flower2 className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
          <span>Bloom #{String(activeFlower.id).padStart(2, "0")}</span>
        </button>
      </div>
    </aside>
  );
}
