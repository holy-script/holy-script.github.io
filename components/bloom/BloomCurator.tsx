/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Flower2,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import {
  BLOOM_SLOT_META,
  FLOWERS,
  type AuraLevel,
} from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";

const AURA_OPTIONS: { id: AuraLevel; label: string }[] = [
  { id: "soft", label: "Soft" },
  { id: "rich", label: "Rich" },
  { id: "off", label: "Off" },
];

export function BloomCurator() {
  const {
    slots,
    setSlot,
    cycleSlot,
    resetSlots,
    auraLevel,
    setAuraLevel,
    curatorOpen,
    setCuratorOpen,
  } = useSite();
  const [copied, setCopied] = useState(false);

  const handleCopySelections = async () => {
    const summary = BLOOM_SLOT_META.map((m) => {
      const id = slots[m.id];
      return `${m.id}: ${id === null ? "off" : `#${String(id).padStart(2, "0")}`}`;
    }).join(", ");
    try {
      await navigator.clipboard.writeText(`${summary} (aura: ${auraLevel})`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
          <Flower2 className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
          <span>Blooms</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Per-Position Bloom Curator"
      className="no-print fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-sm bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border-strong)] shadow-2xl"
    >
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)]">
        <div className="flex items-center gap-2 font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
          <Flower2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>BLOOM CURATOR // PER-SLOT</span>
        </div>
        <button
          type="button"
          onClick={() => setCuratorOpen(false)}
          aria-label="Close Bloom Curator"
          className="p-1 min-w-[28px] min-h-[28px] flex items-center justify-center border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="p-3.5 space-y-2.5">
        {BLOOM_SLOT_META.map((slotMeta) => {
          const currentId = slots[slotMeta.id];
          const flower =
            currentId !== null
              ? FLOWERS.find((f) => f.id === currentId) ?? FLOWERS[0]
              : null;

          return (
            <div
              key={slotMeta.id}
              className="border border-[var(--grid)] bg-[var(--inset)] p-2.5 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 shrink-0 border border-[var(--grid)] bg-[var(--surface)] flex items-center justify-center overflow-hidden">
                  {flower ? (
                    <img
                      src={assetPath(flower.src)}
                      alt=""
                      width={36}
                      height={36}
                      className="w-8 h-8 object-contain"
                    />
                  ) : (
                    <span className="font-mono-tech text-[9px] uppercase text-[var(--muted)]">
                      OFF
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    {slotMeta.label}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--amber)] truncate">
                    {flower
                      ? `#${String(flower.id).padStart(2, "0")} · ${flower.label}`
                      : "Disabled"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => cycleSlot(slotMeta.id, -1)}
                  aria-label={`Previous flower for ${slotMeta.label}`}
                  className="p-1.5 min-w-[28px] min-h-[28px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-center"
                >
                  <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <select
                  aria-label={`Select flower for ${slotMeta.label}`}
                  value={currentId === null ? "off" : String(currentId)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSlot(slotMeta.id, val === "off" ? null : Number(val));
                  }}
                  className="font-mono-tech text-[10px] px-1.5 py-1 min-h-[28px] border border-[var(--grid)] bg-[var(--surface)] text-[var(--ink)]"
                >
                  {FLOWERS.map((f) => (
                    <option key={f.id} value={String(f.id)}>
                      #{String(f.id).padStart(2, "0")}
                    </option>
                  ))}
                  <option value="off">Off</option>
                </select>
                <button
                  type="button"
                  onClick={() => cycleSlot(slotMeta.id, 1)}
                  aria-label={`Next flower for ${slotMeta.label}`}
                  className="p-1.5 min-w-[28px] min-h-[28px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-center"
                >
                  <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}

        {/* Aura Glow Toggle */}
        <div className="border border-[var(--grid)] bg-[var(--inset)] p-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            <Sparkles className="w-3 h-3 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
            <span>Aura Glow</span>
          </div>
          <div className="flex items-center gap-1" role="group" aria-label="Aura Glow Intensity">
            {AURA_OPTIONS.map((opt) => {
              const active = auraLevel === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setAuraLevel(opt.id)}
                  className={`font-mono-tech text-[10px] uppercase px-2 py-1 min-h-[28px] border transition-colors ${
                    active
                      ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--ink)] font-bold"
                      : "border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={resetSlots}
            className="tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--border-strong)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleCopySelections}
            className="tactile-btn font-mono-tech text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 min-h-[32px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                <span>Copied Selections</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                <span>Copy Selections</span>
              </>
            )}
          </button>
        </div>

        <div aria-live="polite" className="sr-only">
          {copied ? "Bloom slot selections copied to clipboard." : ""}
        </div>
      </div>
    </aside>
  );
}
