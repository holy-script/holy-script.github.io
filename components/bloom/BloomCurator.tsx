/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Palette,
  RotateCcw,
  Sparkles,
  Waves,
  X,
} from "lucide-react";
import { BLOOM_SLOT_META, type AuraLevel } from "@/data/portfolio";
import {
  ELEMENTS_MODE_OPTIONS,
  SLOT_DECORATIVE_OPTIONS,
  SURFACE_OPTIONS,
  VIBE_ORDER,
  VIBES,
  findDecorativeAsset,
} from "@/data/vibes";
import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";

const AURA_OPTIONS: { id: AuraLevel; label: string }[] = [
  { id: "soft", label: "Soft" },
  { id: "rich", label: "Rich" },
  { id: "off", label: "Off" },
];

export function BloomCurator() {
  const {
    vibe,
    setVibe,
    surface,
    setSurface,
    elementsMode,
    setElementsMode,
    showDivider,
    setShowDivider,
    slots,
    setSlot,
    cycleSlot,
    resetVibe,
    auraLevel,
    setAuraLevel,
    curatorOpen,
    setCuratorOpen,
  } = useSite();
  const [copied, setCopied] = useState(false);

  const handleCopyConfig = async () => {
    const slotStr = BLOOM_SLOT_META.map(
      (m) => `${m.id}: ${slots[m.id] ?? "off"}`
    ).join(" | ");
    const summary = `vibe: ${vibe} | surface: ${surface} | elements: ${elementsMode} | divider: ${showDivider ? "on" : "off"} | aura: ${auraLevel} | ${slotStr}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (!curatorOpen) {
    return (
      <div className="no-print fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setCuratorOpen(true)}
          aria-expanded="false"
          className="tactile-btn font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 min-h-[40px] bg-[var(--surface)]/95 backdrop-blur-md text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--flame)] flex items-center gap-2 shadow-lg"
        >
          <span className="flex items-center -space-x-1" aria-hidden="true">
            <span
              className="w-2.5 h-2.5 rounded-full border border-white/20"
              style={{ backgroundColor: VIBES[vibe].swatches.teal }}
            />
            <span
              className="w-2.5 h-2.5 rounded-full border border-white/20"
              style={{ backgroundColor: VIBES[vibe].swatches.flame }}
            />
          </span>
          <span>Vibe Studio</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Vibe Studio — Theme, Surface & Element Explorer"
      className="no-print fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-md max-h-[82vh] flex flex-col bg-[var(--surface)]/95 backdrop-blur-xl border border-[var(--border-strong)] shadow-2xl rounded-xl overflow-hidden"
    >
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)] shrink-0">
        <div className="flex items-center gap-2 font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--teal)]">
          <Palette className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
          <span>VIBE STUDIO // 5-PRESET EXPLORER</span>
        </div>
        <button
          type="button"
          onClick={() => setCuratorOpen(false)}
          aria-label="Close Vibe Studio"
          className="p-1 min-w-[28px] min-h-[28px] flex items-center justify-center rounded-md border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="p-3.5 space-y-3 overflow-y-auto">
        {/* 5 Vibe Chips */}
        <div className="space-y-1.5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            Color &amp; Mood Preset
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {VIBE_ORDER.map((id) => {
              const preset = VIBES[id];
              const active = vibe === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setVibe(id, true)}
                  className={`px-2.5 py-2 rounded-lg border text-left transition-colors flex flex-col gap-1 ${
                    active
                      ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--ink)]"
                      : "border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  }`}
                >
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/25"
                      style={{ backgroundColor: preset.swatches.bg }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/25"
                      style={{ backgroundColor: preset.swatches.ocean }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/25"
                      style={{ backgroundColor: preset.swatches.flame }}
                    />
                  </div>
                  <span className="font-mono-tech text-[10px] font-bold tracking-wide truncate">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Surface Style */}
        <div className="space-y-1.5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            Surface Style
          </div>
          <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Surface Style">
            {SURFACE_OPTIONS.map((opt) => {
              const active = surface === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSurface(opt.id)}
                  className={`font-mono-tech text-[10px] px-2 py-1.5 rounded-md border transition-colors ${
                    active
                      ? "border-[var(--teal)] bg-[var(--elevated)] text-[var(--ink)] font-bold"
                      : "border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {opt.label.replace(" ", "\u00A0")}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Elements Mode */}
        <div className="space-y-1.5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            Visual Elements Kit
          </div>
          <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Visual Elements Kit">
            {ELEMENTS_MODE_OPTIONS.map((opt) => {
              const active = elementsMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setElementsMode(opt.id)}
                  className={`font-mono-tech text-[10px] px-2 py-1.5 rounded-md border transition-colors ${
                    active
                      ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--ink)] font-bold"
                      : "border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider & Aura Controls */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={showDivider}
            onClick={() => setShowDivider(!showDivider)}
            className={`rounded-md border px-2.5 py-2 flex items-center justify-between gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider ${
              showDivider
                ? "border-[var(--ocean)] bg-[var(--elevated)] text-[var(--ink)] font-bold"
                : "border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)]"
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <Waves className="w-3 h-3 text-[var(--ocean)]" strokeWidth={1.75} aria-hidden="true" />
              <span>Divider</span>
            </span>
            <span>{showDivider ? "ON" : "OFF"}</span>
          </button>

          <div className="rounded-md border border-[var(--grid)] bg-[var(--inset)] px-2 py-1.5 flex items-center justify-between gap-1">
            <Sparkles className="w-3 h-3 text-[var(--amber)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <div className="flex items-center gap-0.5" role="group" aria-label="Aura Glow Intensity">
              {AURA_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={auraLevel === opt.id}
                  onClick={() => setAuraLevel(opt.id)}
                  className={`font-mono-tech text-[9px] uppercase px-1.5 py-0.5 rounded ${
                    auraLevel === opt.id
                      ? "bg-[var(--elevated)] text-[var(--ink)] font-bold border border-[var(--flame)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Per-Slot Pickers */}
        <div className="space-y-1.5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            Per-Slot Accent Elements
          </div>
          {BLOOM_SLOT_META.map((slotMeta) => {
            const currentId = slots[slotMeta.id];
            const asset = findDecorativeAsset(currentId);

            return (
              <div
                key={slotMeta.id}
                className="rounded-lg border border-[var(--grid)] bg-[var(--inset)] p-2 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 shrink-0 rounded border border-[var(--grid)] bg-[var(--surface)] flex items-center justify-center overflow-hidden">
                    {asset ? (
                      <img
                        src={assetPath(asset.src)}
                        alt=""
                        width={32}
                        height={32}
                        className="w-7 h-7 object-contain"
                      />
                    ) : (
                      <span className="font-mono-tech text-[8px] uppercase text-[var(--muted)]">
                        OFF
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                      {slotMeta.label}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--amber)] truncate">
                      {asset ? asset.label : "Disabled"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => cycleSlot(slotMeta.id, -1)}
                    aria-label={`Previous element for ${slotMeta.label}`}
                    className="p-1 min-w-[26px] min-h-[26px] rounded border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-center"
                  >
                    <ChevronLeft className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <select
                    aria-label={`Select element for ${slotMeta.label}`}
                    value={currentId ?? "off"}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSlot(slotMeta.id, val === "off" ? null : val);
                    }}
                    className="font-mono-tech text-[10px] px-1.5 py-1 min-h-[26px] max-w-[116px] rounded border border-[var(--grid)] bg-[var(--surface)] text-[var(--ink)]"
                  >
                    <optgroup label="Coastal Elements">
                      {SLOT_DECORATIVE_OPTIONS.filter((a) => a.category === "coastal").map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.label}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Palash Flowers">
                      {SLOT_DECORATIVE_OPTIONS.filter((a) => a.category === "palash").map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.label}
                        </option>
                      ))}
                    </optgroup>
                    <option value="off">Off</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => cycleSlot(slotMeta.id, 1)}
                    aria-label={`Next element for ${slotMeta.label}`}
                    className="p-1 min-w-[26px] min-h-[26px] rounded border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-center"
                  >
                    <ChevronRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Link to Full Comparison Page */}
        <Link
          href="/explore"
          onClick={() => setCuratorOpen(false)}
          className="tactile-btn w-full font-mono-tech text-[10px] font-bold uppercase tracking-wider px-3 py-2 rounded-lg border border-[var(--teal)]/50 bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--ink)] flex items-center justify-between"
        >
          <span>Open Full Comparison (/explore)</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
        </Link>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <button
            type="button"
            onClick={resetVibe}
            className="tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] rounded-md border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--border-strong)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleCopyConfig}
            className="tactile-btn font-mono-tech text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 min-h-[32px] rounded-md bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                <span>Copied Config</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                <span>Copy Final Config</span>
              </>
            )}
          </button>
        </div>

        <div aria-live="polite" className="sr-only">
          {copied ? "Final vibe configuration copied to clipboard." : ""}
        </div>
      </div>
    </aside>
  );
}
