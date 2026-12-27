/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Layers,
  Palette,
  RotateCcw,
  Sparkles,
  SunMoon,
  Waves,
} from "lucide-react";
import { BLOOM_SLOT_META } from "@/data/portfolio";
import {
  COASTAL_ASSETS,
  ELEMENTS_MODE_OPTIONS,
  PALASH_ASSETS,
  SURFACE_OPTIONS,
  VIBE_ORDER,
  VIBES,
  type DecorativeAsset,
  type SurfaceStyle,
  type VibeId,
} from "@/data/vibes";
import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";
import { Container } from "@/components/ui/Container";

export function ExploreStudio() {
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
    auraLevel,
    resetVibe,
  } = useSite();

  const [swatchMode, setSwatchMode] = useState<"dark" | "light">("dark");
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

  const renderAssetCard = (asset: DecorativeAsset) => {
    const isHero = slots.hero === asset.id;
    const isFooter = slots.footer === asset.id;
    const isDivider = asset.category === "divider";

    return (
      <div
        key={asset.id}
        className="surface-card border border-[var(--grid)] bg-[var(--surface)] overflow-hidden flex flex-col"
      >
        <div
          className={`relative h-44 flex items-center justify-center p-4 transition-colors ${
            swatchMode === "dark" ? "bg-[#08131a]" : "bg-[#ebf3f5]"
          }`}
        >
          <img
            src={assetPath(asset.src)}
            alt={asset.label}
            width={asset.width}
            height={asset.height}
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full object-contain drop-shadow-[0_10px_22px_rgba(2,10,16,0.35)]"
          />
          <span
            className={`absolute top-2.5 left-2.5 font-mono-tech text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${
              swatchMode === "dark"
                ? "border-white/15 bg-white/5 text-[#d7ecf3]"
                : "border-[#0f2430]/15 bg-[#0f2430]/5 text-[#0f2430]"
            }`}
          >
            {asset.category}
          </span>
        </div>

        <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
          <div>
            <div className="font-display text-sm text-[var(--ink)]">{asset.label}</div>
            <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
              {asset.note}
            </p>
          </div>

          {isDivider ? (
            <button
              type="button"
              onClick={() => setShowDivider(!showDivider)}
              className={`tactile-btn font-mono-tech text-[10px] font-bold uppercase tracking-wider px-2.5 py-2 rounded-md border w-full ${
                showDivider
                  ? "border-[var(--teal)] bg-[var(--elevated)] text-[var(--ink)]"
                  : "border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {showDivider ? "Divider Active (Click to Hide)" : "Enable Section Divider"}
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setSlot("hero", asset.id)}
                className={`tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1.5 rounded-md border ${
                  isHero
                    ? "border-[var(--flame)] bg-[var(--flame)] text-[var(--on-flame)] font-bold"
                    : "border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)] hover:border-[var(--flame)]"
                }`}
              >
                {isHero ? "In Hero ✓" : "Test in Hero"}
              </button>
              <button
                type="button"
                onClick={() => setSlot("footer", asset.id)}
                className={`tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1.5 rounded-md border ${
                  isFooter
                    ? "border-[var(--teal)] bg-[var(--elevated)] text-[var(--ink)] font-bold"
                    : "border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)] hover:border-[var(--teal)]"
                }`}
              >
                {isFooter ? "In Footer ✓" : "Test in Footer"}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full py-10 md:py-14 space-y-14">
      {/* Header */}
      <section>
        <Container className="space-y-6">
          <div className="surface-card border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--teal)]">
                <Palette className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                <span>5-Vibe Live Design Explorer // Wave 9</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl tracking-[-0.03em] text-[var(--ink)]">
                Compare Coastal Vibes &amp; Surfaces
              </h1>
              <p className="text-[15px] text-[var(--muted)] leading-relaxed">
                Preview all four cool coastal presets against the saved warm Ember Wood baseline. Mix frosted glass, soft matte, or crisp architectural surfaces, audition every transparent cutout on dark or light swatches, and copy your winning combo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={resetVibe}
                className="tactile-btn font-mono-tech text-xs uppercase tracking-wider px-3.5 py-2.5 min-h-[42px] border border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
              <button
                type="button"
                onClick={handleCopyConfig}
                className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[42px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>Copied Config</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy Final Config</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* 5 Vibe Preset Cards */}
      <section>
        <Container className="space-y-5">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h2 className="font-display text-2xl text-[var(--ink)]">
                1. Five Curated Vibes
              </h2>
              <p className="text-sm text-[var(--muted)]">
                Active preset: <span className="font-mono-tech text-[var(--teal)]">{VIBES[vibe].label}</span> · Click any card to apply live, or jump directly to the homepage preview.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
            {VIBE_ORDER.map((id: VibeId) => {
              const preset = VIBES[id];
              const active = vibe === id;
              const s = preset.swatches;

              return (
                <article
                  key={id}
                  className={`surface-card border overflow-hidden flex flex-col transition-all ${
                    active
                      ? "border-[var(--flame)] ring-1 ring-[var(--flame)]/40"
                      : "border-[var(--grid)]"
                  } bg-[var(--surface)]`}
                >
                  {/* Mini Live UI Preview */}
                  <div
                    className="p-4 flex flex-col gap-3 border-b border-[var(--grid)]"
                    style={{ backgroundColor: s.bg, color: s.ink }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono-tech text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: s.surface,
                          color: s.teal,
                          border: `1px solid ${s.teal}44`,
                        }}
                      >
                        {preset.scheme}
                      </span>
                      <div className="flex items-center gap-1" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.ocean }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.teal }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.flame }} />
                      </div>
                    </div>

                    <div
                      className="p-3 rounded-lg flex flex-col gap-2"
                      style={{
                        backgroundColor: s.surface,
                        border: `1px solid ${s.ink}18`,
                      }}
                    >
                      <div className="font-display text-sm leading-tight" style={{ color: s.ink }}>
                        Agentic AI.
                      </div>
                      <div className="text-[11px] leading-snug opacity-80" style={{ color: s.ink }}>
                        Production systems with calm contrast.
                      </div>
                      <div className="flex items-center gap-1.5 pt-1">
                        <span
                          className="font-mono-tech text-[9px] font-bold uppercase px-2 py-1 rounded"
                          style={{
                            backgroundColor: s.flame,
                            color: preset.scheme === "light" ? "#f8fafb" : s.bg,
                          }}
                        >
                          CTA Pop
                        </span>
                        <span
                          className="font-mono-tech text-[9px] uppercase px-2 py-1 rounded"
                          style={{ color: s.teal, border: `1px solid ${s.teal}55` }}
                        >
                          Ocean
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base text-[var(--ink)]">{preset.label}</h3>
                        {id === "deep-tide" && (
                          <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--teal)]">
                            Default
                          </span>
                        )}
                        {id === "ember-wood" && (
                          <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--amber)]">
                            Wave 8
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{preset.tagline}</p>
                      <div className="font-mono-tech text-[10px] text-[var(--muted)] pt-1">
                        {preset.defaultSurface} · {preset.defaultElements}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => setVibe(id, true)}
                        className={`tactile-btn font-mono-tech text-[10px] font-bold uppercase tracking-wider px-3 py-2 rounded-md border w-full ${
                          active
                            ? "bg-[var(--flame)] border-[var(--flame)] text-[var(--on-flame)]"
                            : "bg-[var(--inset)] border-[var(--grid)] text-[var(--ink)] hover:border-[var(--flame)]"
                        }`}
                      >
                        {active ? "Active Preset ✓" : "Apply Live"}
                      </button>
                      <Link
                        href={`/?vibe=${id}`}
                        className="tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-md border border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--teal)] inline-flex items-center justify-center gap-1"
                      >
                        <span>Preview Home</span>
                        <ArrowRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Surface Styles & Element Kits */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 3 Surface Styles */}
          <div className="surface-card border border-[var(--grid)] bg-[var(--surface)] p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="font-display text-xl text-[var(--ink)]">2. Surface Styles</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SURFACE_OPTIONS.map((opt) => {
                const active = surface === opt.id;
                const radiusPreview: Record<SurfaceStyle, string> = {
                  glass: "rounded-2xl backdrop-blur-md bg-[var(--glass-bg)] border-[var(--glass-border)]",
                  soft: "rounded-xl bg-[var(--inset)] border-[var(--border-strong)]",
                  crisp: "rounded-none bg-[var(--inset)] border-[var(--grid)]",
                };
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSurface(opt.id)}
                    className={`p-3.5 text-left border transition-all flex flex-col gap-2 ${
                      radiusPreview[opt.id]
                    } ${active ? "ring-1 ring-[var(--teal)] border-[var(--teal)]" : "hover:border-[var(--border-strong)]"}`}
                  >
                    <span className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">
                      {opt.label}
                    </span>
                    <span className="text-[11px] text-[var(--muted)] leading-snug">
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Element Kits */}
          <div className="surface-card border border-[var(--grid)] bg-[var(--surface)] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-display text-xl text-[var(--ink)]">3. Visual Element Kits</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowDivider(!showDivider)}
                className={`font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border inline-flex items-center gap-1.5 ${
                  showDivider
                    ? "border-[var(--ocean)] bg-[var(--elevated)] text-[var(--ink)] font-bold"
                    : "border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)]"
                }`}
              >
                <Waves className="w-3 h-3 text-[var(--ocean)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Caustic Divider: {showDivider ? "ON" : "OFF"}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ELEMENTS_MODE_OPTIONS.map((opt) => {
                const active = elementsMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setElementsMode(opt.id)}
                    className={`p-3.5 text-left rounded-xl border transition-all flex flex-col gap-1 ${
                      active
                        ? "border-[var(--flame)] bg-[var(--elevated)]"
                        : "border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <span className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">
                      {opt.label}
                    </span>
                    <span className="text-[11px] text-[var(--muted)] leading-snug">
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Full Visual Elements Shelf */}
      <section>
        <Container className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl text-[var(--ink)]">
                4. Transparent Coastal Elements Shelf
              </h2>
              <p className="text-sm text-[var(--muted)]">
                Audit alpha edges against both dark &amp; light coastal backdrops and click any cutout to test it live in Hero or Footer.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSwatchMode((m) => (m === "dark" ? "light" : "dark"))}
              className="tactile-btn font-mono-tech text-xs uppercase tracking-wider px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] inline-flex items-center gap-2"
            >
              <SunMoon className="w-4 h-4 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
              <span>Swatch: {swatchMode === "dark" ? "Deep Tide (#08131a)" : "Sea Mist (#ebf3f5)"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COASTAL_ASSETS.map(renderAssetCard)}
          </div>

          <div className="pt-6 space-y-4">
            <h3 className="font-display text-xl text-[var(--ink)]">
              Palash Flower Cutouts (Wave 8 Library)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {PALASH_ASSETS.map(renderAssetCard)}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
