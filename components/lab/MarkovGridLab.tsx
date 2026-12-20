"use client";

import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play, RotateCcw, StepForward } from "lucide-react";

type RuleSetId = "maze" | "circuits" | "courtyard";

const RULE_SETS: { id: RuleSetId; label: string; legend: string }[] = [
  { id: "maze", label: "Backtracking Maze", legend: "Head carves corridors + backtracks dead-ends" },
  { id: "circuits", label: "Circuit Traces", legend: "Orthogonal signal buses & via junctions" },
  { id: "courtyard", label: "Isometric Courtyard", legend: "Stepped stone terraces & teal basins" },
];

// Cell codes: 0=empty/stone, 1=path/trace, 2=active head, 3=junction/water, 4=terrace/visited
const GRID_N = 15;

interface SimState {
  grid: number[];
  steps: number;
  matches: number;
  done: boolean;
}

function createInitialState(rule: RuleSetId): SimState {
  const grid = new Array<number>(GRID_N * GRID_N).fill(0);
  if (rule === "maze") {
    const startR = 1 + 2 * Math.floor(Math.random() * 6);
    const startC = 1 + 2 * Math.floor(Math.random() * 6);
    grid[startR * GRID_N + startC] = 2;
  } else if (rule === "circuits") {
    for (let i = 0; i < 4; i++) {
      const r = 1 + Math.floor(Math.random() * (GRID_N - 2));
      const c = 1 + Math.floor(Math.random() * (GRID_N - 2));
      grid[r * GRID_N + c] = i === 0 ? 2 : 3;
    }
  } else {
    // Seed courtyard corners & central basin
    const c = Math.floor(GRID_N / 2);
    grid[c * GRID_N + c] = 3;
    grid[(c - 1) * GRID_N + c] = 2;
    grid[(c + 1) * GRID_N + c] = 2;
  }
  return { grid, steps: 0, matches: 0, done: false };
}

function stepSimulation(prev: SimState, rule: RuleSetId): SimState {
  if (prev.done) return prev;
  const next = [...prev.grid];
  let matched = 0;

  if (rule === "maze") {
    const heads: number[] = [];
    next.forEach((v, idx) => {
      if (v === 2) heads.push(idx);
    });
    if (heads.length > 0) {
      const idx = heads[Math.floor(Math.random() * heads.length)];
      const r = Math.floor(idx / GRID_N);
      const c = idx % GRID_N;
      const dirs = [
        [-2, 0],
        [2, 0],
        [0, -2],
        [0, 2],
      ].sort(() => Math.random() - 0.5);
      let carved = false;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr > 0 && nr < GRID_N - 1 && nc > 0 && nc < GRID_N - 1 && next[nr * GRID_N + nc] === 0) {
          next[(r + dr / 2) * GRID_N + (c + dc / 2)] = 1;
          next[idx] = 4;
          next[nr * GRID_N + nc] = 2;
          matched++;
          carved = true;
          break;
        }
      }
      if (!carved) {
        next[idx] = 1;
        // Backtrack to any neighbor marked 4 (active stack trail)
        for (const [dr, dc] of dirs) {
          const mr = r + dr / 2;
          const mc = c + dc / 2;
          const nr = r + dr;
          const nc = c + dc;
          if (
            nr > 0 &&
            nr < GRID_N - 1 &&
            nc > 0 &&
            nc < GRID_N - 1 &&
            next[mr * GRID_N + mc] === 1 &&
            next[nr * GRID_N + nc] === 4
          ) {
            next[nr * GRID_N + nc] = 2;
            matched++;
            break;
          }
        }
      }
    } else {
      return { ...prev, done: true };
    }
  } else if (rule === "circuits") {
    const candidates: number[] = [];
    for (let r = 1; r < GRID_N - 1; r++) {
      for (let c = 1; c < GRID_N - 1; c++) {
        const v = next[r * GRID_N + c];
        if (v === 2 || v === 3) candidates.push(r * GRID_N + c);
      }
    }
    if (candidates.length === 0 || prev.steps > 90) {
      return { ...prev, done: true };
    }
    const idx = candidates[Math.floor(Math.random() * candidates.length)];
    const r = Math.floor(idx / GRID_N);
    const c = idx % GRID_N;
    const dirs = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ].sort(() => Math.random() - 0.5);
    let grew = false;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 1 && nr < GRID_N - 1 && nc >= 1 && nc < GRID_N - 1 && next[nr * GRID_N + nc] === 0) {
        next[idx] = 1;
        next[nr * GRID_N + nc] = Math.random() < 0.25 ? 3 : 2;
        matched++;
        grew = true;
        break;
      }
    }
    if (!grew) next[idx] = 4;
  } else {
    // Courtyard cellular growth
    if (prev.steps > 60) return { ...prev, done: true };
    const frontier: number[] = [];
    for (let r = 1; r < GRID_N - 1; r++) {
      for (let c = 1; c < GRID_N - 1; c++) {
        const idx = r * GRID_N + c;
        if (next[idx] === 2) frontier.push(idx);
      }
    }
    if (frontier.length === 0) return { ...prev, done: true };
    const idx = frontier[Math.floor(Math.random() * frontier.length)];
    const r = Math.floor(idx / GRID_N);
    const c = idx % GRID_N;
    const dirs = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 1 && nr < GRID_N - 1 && nc >= 1 && nc < GRID_N - 1) {
        const nIdx = nr * GRID_N + nc;
        if (next[nIdx] === 0 && Math.random() < 0.55) {
          next[nIdx] = Math.random() < 0.18 ? 3 : 2;
          matched++;
        }
      }
    }
    next[idx] = 4;
  }

  return {
    grid: next,
    steps: prev.steps + 1,
    matches: prev.matches + matched,
    done: false,
  };
}

function cellColor(val: number): string {
  if (val === 1) return "var(--ink)";
  if (val === 2) return "var(--flame)";
  if (val === 3) return "var(--teal)";
  if (val === 4) return "var(--amber)";
  return "var(--inset)";
}

export function MarkovGridLab() {
  const shouldReduce = useReducedMotion();
  const [rule, setRule] = useState<RuleSetId>("maze");
  const [sim, setSim] = useState<SimState>(() => createInitialState("maze"));
  const [playing, setPlaying] = useState(!shouldReduce);

  const handleReset = useCallback(
    (nextRule: RuleSetId = rule) => {
      setRule(nextRule);
      setSim(createInitialState(nextRule));
      setPlaying(!shouldReduce);
    },
    [rule, shouldReduce]
  );

  useEffect(() => {
    if (!playing || sim.done || shouldReduce) return;
    const timer = setInterval(() => {
      setSim((prev) => stepSimulation(prev, rule));
    }, 95);
    return () => clearInterval(timer);
  }, [playing, sim.done, rule, shouldReduce]);

  const activeRule = RULE_SETS.find((r) => r.id === rule) ?? RULE_SETS[0];

  return (
    <section className="border border-[var(--grid)] bg-[var(--surface)] flex flex-col">
      <div className="px-4 py-3 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            LAB-02 // MARKOVJUNIOR GRID REWRITER
          </span>
          <h2 className="font-display text-xl text-[var(--ink)]">
            Probabilistic Rule Rewrite Simulation
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1"
          >
            {playing && !sim.done ? (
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
            onClick={() => {
              setPlaying(false);
              setSim((prev) => stepSimulation(prev, rule));
            }}
            className="tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--teal)] text-[var(--ink)] inline-flex items-center gap-1"
          >
            <StepForward className="w-3 h-3 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={() => handleReset(rule)}
            className="tactile-btn font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            <span>New Seed</span>
          </button>
        </div>
      </div>

      {/* Rule Selectors */}
      <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--bg)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {RULE_SETS.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={rule === r.id}
              onClick={() => handleReset(r.id)}
              className={`font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 min-h-[28px] border ${
                rule === r.id
                  ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--ink)] font-bold"
                  : "border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="font-mono-tech text-[10px] text-[var(--teal)]">
          STEPS: {sim.steps} · REWRITES: {sim.matches} {sim.done ? "· CONVERGED" : ""}
        </div>
      </div>

      {/* 15x15 Grid */}
      <div className="p-4 sm:p-6 bg-[var(--bg)] flex flex-col items-center gap-3">
        <div
          className="grid gap-[1px] bg-[var(--grid)] border border-[var(--grid)] p-[1px] w-full max-w-[300px]"
          style={{ gridTemplateColumns: `repeat(${GRID_N}, minmax(0, 1fr))` }}
          role="img"
          aria-label={`MarkovJunior ${activeRule.label} procedural grid at step ${sim.steps}`}
        >
          {sim.grid.map((cell, i) => (
            <div
              key={i}
              className="aspect-square transition-colors duration-150"
              style={{ backgroundColor: cellColor(cell) }}
            />
          ))}
        </div>
        <p className="font-mono-tech text-[10px] text-[var(--muted)] text-center">
          {activeRule.legend}
        </p>
      </div>
    </section>
  );
}
