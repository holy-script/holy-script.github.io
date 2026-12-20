"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Check, Copy, Pause, Play } from "lucide-react";

type CurveKind = "lissajous" | "rose" | "hypotrochoid";

interface CurvePreset {
  id: string;
  label: string;
  kind: CurveKind;
  freqA: number;
  freqB: number;
  phase: number;
  petals: number;
  speed: number;
}

const PRESETS: CurvePreset[] = [
  { id: "openfoci", label: "OpenFOCI 10Hz", kind: "lissajous", freqA: 5, freqB: 4, phase: 1.1, petals: 4, speed: 1.0 },
  { id: "knot", label: "Harmonic Knot", kind: "lissajous", freqA: 3, freqB: 2, phase: 0.78, petals: 3, speed: 0.8 },
  { id: "rose", label: "Signal Rose", kind: "rose", freqA: 4, freqB: 3, phase: 0.4, petals: 5, speed: 0.9 },
  { id: "orbital", label: "Orbital Sync", kind: "hypotrochoid", freqA: 7, freqB: 3, phase: 0.2, petals: 5, speed: 1.2 },
];

export function MathCurveStudio() {
  const shouldReduce = useReducedMotion();
  const [kind, setKind] = useState<CurveKind>("lissajous");
  const [freqA, setFreqA] = useState(5);
  const [freqB, setFreqB] = useState(4);
  const [phase, setPhase] = useState(1.1);
  const [petals, setPetals] = useState(4);
  const [speed, setSpeed] = useState(1.0);
  const [playing, setPlaying] = useState(true);
  const [liveOffset, setLiveOffset] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!playing || shouldReduce) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) * 0.001;
      last = now;
      setLiveOffset((prev) => (prev + dt * speed * 0.7) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, shouldReduce]);

  const { mainPath, ghostPath } = useMemo(() => {
    const build = (phiShift: number) => {
      const steps = 240;
      const cx = 160;
      const cy = 120;
      const pts: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        let x = cx;
        let y = cy;
        if (kind === "lissajous") {
          x = cx + 115 * Math.sin(freqA * t + phase + phiShift);
          y = cy + 88 * Math.sin(freqB * t);
        } else if (kind === "rose") {
          const r = 92 * Math.cos(petals * t + phase + phiShift);
          x = cx + r * Math.cos(t);
          y = cy + r * Math.sin(t);
        } else {
          const R = 64;
          const r = Math.max(10, freqB * 9);
          const d = 16 + petals * 6;
          x = cx + (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t + phase + phiShift);
          y = cy + (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t + phase + phiShift);
        }
        pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`);
      }
      return `${pts.join(" ")} Z`;
    };
    return {
      mainPath: build(liveOffset),
      ghostPath: build(liveOffset - 0.35),
    };
  }, [kind, freqA, freqB, phase, petals, liveOffset]);

  const handleCopySvg = async () => {
    const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" fill="none"><path d="${ghostPath}" stroke="#2dd4bf" stroke-width="1.2" opacity="0.45"/><path d="${mainPath}" stroke="#ff531a" stroke-width="2"/></svg>`;
    try {
      await navigator.clipboard.writeText(svgMarkup);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const applyPreset = (p: CurvePreset) => {
    setKind(p.kind);
    setFreqA(p.freqA);
    setFreqB(p.freqB);
    setPhase(p.phase);
    setPetals(p.petals);
    setSpeed(p.speed);
  };

  return (
    <section className="border border-[var(--grid)] bg-[var(--surface)] flex flex-col">
      <div className="px-4 py-3 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            LAB-01 // PARAMETRIC MATH-CURVE STUDIO
          </span>
          <h2 className="font-display text-xl text-[var(--ink)]">
            Lissajous, Rose &amp; Hypotrochoid Generator
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1"
          >
            {playing && !shouldReduce ? (
              <>
                <Pause className="w-3 h-3 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleCopySvg}
            className="tactile-btn font-mono-tech text-[10px] font-bold uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                <span>Copied SVG</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                <span>Copy SVG</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Presets */}
      <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--bg)] flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p)}
            className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 min-h-[28px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)]"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Canvas + Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-[var(--grid)]">
        <div className="lg:col-span-7 bg-[var(--bg)] p-4 flex items-center justify-center">
          <svg
            viewBox="0 0 320 240"
            className="w-full max-w-md h-auto border border-[var(--grid)] bg-[var(--surface)]"
            role="img"
            aria-label={`Parametric ${kind} mathematical curve visualization`}
          >
            <line x1="160" y1="0" x2="160" y2="240" stroke="var(--grid)" strokeDasharray="3 3" />
            <line x1="0" y1="120" x2="320" y2="120" stroke="var(--grid)" strokeDasharray="3 3" />
            <path d={ghostPath} fill="none" stroke="var(--teal)" strokeWidth="1.25" opacity="0.45" />
            <path d={mainPath} fill="none" stroke="var(--flame)" strokeWidth="2" />
          </svg>
        </div>

        <div className="lg:col-span-5 bg-[var(--surface)] p-4 sm:p-5 space-y-3 font-mono-tech text-[11px]">
          <label className="block">
            <span className="flex justify-between text-[var(--muted)] mb-1">
              <span>FREQ A</span>
              <strong className="text-[var(--ink)]">{freqA}</strong>
            </span>
            <input
              type="range"
              min={1}
              max={12}
              step={1}
              value={freqA}
              onChange={(e) => setFreqA(Number(e.target.value))}
              className="w-full accent-[var(--flame)]"
            />
          </label>

          <label className="block">
            <span className="flex justify-between text-[var(--muted)] mb-1">
              <span>FREQ B</span>
              <strong className="text-[var(--ink)]">{freqB}</strong>
            </span>
            <input
              type="range"
              min={1}
              max={12}
              step={1}
              value={freqB}
              onChange={(e) => setFreqB(Number(e.target.value))}
              className="w-full accent-[var(--flame)]"
            />
          </label>

          <label className="block">
            <span className="flex justify-between text-[var(--muted)] mb-1">
              <span>PHASE</span>
              <strong className="text-[var(--ink)]">{phase.toFixed(2)} rad</strong>
            </span>
            <input
              type="range"
              min={0}
              max={6.28}
              step={0.05}
              value={phase}
              onChange={(e) => setPhase(Number(e.target.value))}
              className="w-full accent-[var(--flame)]"
            />
          </label>

          <label className="block">
            <span className="flex justify-between text-[var(--muted)] mb-1">
              <span>PETALS / HARMONICS</span>
              <strong className="text-[var(--ink)]">{petals}</strong>
            </span>
            <input
              type="range"
              min={2}
              max={9}
              step={1}
              value={petals}
              onChange={(e) => setPetals(Number(e.target.value))}
              className="w-full accent-[var(--flame)]"
            />
          </label>

          <label className="block">
            <span className="flex justify-between text-[var(--muted)] mb-1">
              <span>SWEEP SPEED</span>
              <strong className="text-[var(--ink)]">{speed.toFixed(1)}x</strong>
            </span>
            <input
              type="range"
              min={0.2}
              max={3}
              step={0.2}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-[var(--teal)]"
            />
          </label>
        </div>
      </div>

      <div aria-live="polite" className="sr-only">
        {copied ? "Parametric SVG copied to clipboard." : ""}
      </div>
    </section>
  );
}
