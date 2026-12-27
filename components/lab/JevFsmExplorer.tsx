"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Swords } from "lucide-react";
import { useSite } from "@/components/providers/SiteProviders";

interface BossStateSpec {
  id: string;
  kind: "move" | "attack";
  desc: string;
  cooldownMs?: number;
  range?: [number, number];
  damage?: number;
  notes?: string;
}

interface BossSpec {
  id: string;
  name: string;
  title: string;
  hp: number;
  arena: number;
  persona: string;
  states: BossStateSpec[];
}

// Grounded verbatim in /Users/holyscript/Desktop/projects/jev-fsm-demo/game/boss/defs.ts
const REAL_BOSSES: BossSpec[] = [
  {
    id: "slime",
    name: "GLOOP",
    title: "The Bloated Slime",
    hp: 160,
    arena: 1,
    persona:
      "Slow, simple brute. Only dangerous when it lunges, which has a long wind-up. Cannot attack from range.",
    states: [
      { id: "IDLE", kind: "move", desc: "Rest in place and watch the player." },
      { id: "CRAWL_TOWARD", kind: "move", desc: "Crawl slowly toward the player (36 px/s)." },
      { id: "CRAWL_AWAY", kind: "move", desc: "Reset spacing away from the player (36 px/s)." },
      {
        id: "LUNGE",
        kind: "attack",
        desc: "Wind up, then lunge forward in a heavy melee slam.",
        cooldownMs: 1600,
        range: [30, 130],
        damage: 14,
        notes: "hit frames 9–15, lunge 150 px/s",
      },
    ],
  },
  {
    id: "worm",
    name: "EMBER",
    title: "The Fire Worm",
    hp: 220,
    arena: 2,
    persona:
      "Slow zoner that attacks from range with fire. Flat fireballs bait jumps; lobbed fireballs punish standing still.",
    states: [
      { id: "IDLE", kind: "move", desc: "Coil up and watch the player." },
      { id: "CRAWL_TOWARD", kind: "move", desc: "Crawl toward the player (48 px/s)." },
      { id: "CRAWL_AWAY", kind: "move", desc: "Open up range away from player (48 px/s)." },
      {
        id: "FIREBALL",
        kind: "attack",
        desc: "Spit one flat fireball straight at player height.",
        cooldownMs: 1400,
        range: [90, 420],
        damage: 14,
        notes: "speed 240 px/s",
      },
      {
        id: "LOB",
        kind: "attack",
        desc: "Lob an arcing fireball to player position at launch.",
        cooldownMs: 2600,
        range: [120, 420],
        damage: 16,
        notes: "lob 0.95s arc",
      },
      {
        id: "FAN",
        kind: "attack",
        desc: "Spit three fireballs in a vertical fan (-11°, 0°, +11°).",
        cooldownMs: 4200,
        range: [70, 320],
        damage: 12,
        notes: "3-bolt spread @ 230 px/s",
      },
    ],
  },
  {
    id: "wizard",
    name: "MORVANE",
    title: "The Evil Wizard",
    hp: 260,
    arena: 3,
    persona:
      "Cowardly spellcaster controlling space. Weak in melee; retreats or hops back when pressured and calls bolt rain on stationary players.",
    states: [
      { id: "IDLE", kind: "move", desc: "Stand ready and watch the player." },
      { id: "APPROACH", kind: "move", desc: "Walk into casting range (60 px/s)." },
      { id: "RETREAT", kind: "move", desc: "Run away to open distance (125 px/s)." },
      { id: "HOP_BACK", kind: "move", desc: "Leap backwards away from close threat (200 px/s).", cooldownMs: 2400 },
      {
        id: "BOLT",
        kind: "attack",
        desc: "Cast a fast magic bolt aimed straight at player.",
        cooldownMs: 1000,
        range: [130, 440],
        damage: 14,
        notes: "speed 310 px/s",
      },
      {
        id: "BOLT_RAIN",
        kind: "attack",
        desc: "Call 4 bolts down from the sky after a warning.",
        cooldownMs: 5500,
        range: [0, 520],
        damage: 12,
        notes: "spread 52px, stagger 160ms",
      },
    ],
  },
  {
    id: "bringer",
    name: "THE BRINGER",
    title: "Bringer of Death",
    hp: 360,
    arena: 2,
    persona:
      "Patient, lethal final boss. Long-reach scythe + dark soul pillars. Below 50% HP becomes enraged: pillars spawn in threes.",
    states: [
      { id: "IDLE", kind: "move", desc: "Stand menacingly and watch the player." },
      { id: "STALK", kind: "move", desc: "Walk into scythe range (72 px/s)." },
      { id: "BACKOFF", kind: "move", desc: "Step back to reset spacing or bait (62 px/s)." },
      {
        id: "SCYTHE",
        kind: "attack",
        desc: "Single heavy scythe sweep with lunge step.",
        cooldownMs: 1300,
        range: [20, 120],
        damage: 24,
        notes: "box 84×52, lunge 140 px/s",
      },
      {
        id: "SCYTHE_COMBO",
        kind: "attack",
        desc: "Two back-to-back scythe sweeps (repeat: 2).",
        cooldownMs: 4500,
        range: [20, 110],
        damage: 20,
        notes: "high commitment combo",
      },
      {
        id: "SOUL_PILLAR",
        kind: "attack",
        desc: "Summon dark pillar (1 normal, 3 enraged at [-80, 0, 80]).",
        cooldownMs: 3600,
        range: [0, 600],
        damage: 20,
        notes: "700ms warning delay",
      },
    ],
  },
];

export function JevFsmExplorer() {
  const [bossId, setBossId] = useState<string>("bringer");
  const [distance, setDistance] = useState<number>(110);
  const [enraged, setEnraged] = useState<boolean>(false);
  const { readerLens } = useSite();
  const shouldReduce = useReducedMotion();

  const boss = REAL_BOSSES.find((b) => b.id === bossId) ?? REAL_BOSSES[3];

  const scoredStates = useMemo(() => {
    const scored = boss.states.map((st) => {
      let weight = 8;
      let inRange = true;
      if (st.kind === "attack" && st.range) {
        const [minR, maxR] = st.range;
        inRange = distance >= minR && distance <= maxR;
        if (inRange) {
          weight = 44 + (st.damage ?? 12);
          if (enraged && st.id === "SOUL_PILLAR") weight += 24;
        } else {
          weight = 2;
        }
      } else if (st.id.includes("TOWARD") || st.id === "APPROACH" || st.id === "STALK") {
        weight = distance > 180 ? 38 : 10;
      } else if (st.id.includes("AWAY") || st.id === "RETREAT" || st.id === "HOP_BACK" || st.id === "BACKOFF") {
        weight = distance < 100 ? 40 : 12;
      }
      return { ...st, weight, inRange };
    });

    const total = scored.reduce((sum, s) => sum + s.weight, 0);
    return scored
      .map((s) => ({ ...s, pct: Math.round((s.weight / total) * 100) }))
      .sort((a, b) => b.pct - a.pct);
  }, [boss, distance, enraged]);

  const topChoice = scoredStates[0];

  return (
    <article className="border border-[var(--grid)] bg-[var(--surface)] overflow-hidden">
      <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Swords className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            LAB-03 // JEV VS HUMAN · REAL FSM STATE-GATE EXPLORER
          </span>
        </div>
        <span className="font-mono-tech text-[10px] text-[var(--teal)]">
          SOURCE: jev-fsm-demo/game/boss/defs.ts
        </span>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Boss Selector + Distance / Enrage Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <h2 className="font-display text-2xl text-[var(--ink)]">
              Jev FSM Boss State Gate
            </h2>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={readerLens}
                initial={shouldReduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: shouldReduce ? 0 : 0.18 }}
                className="text-[15px] text-[var(--muted)] mt-1 leading-[1.6]"
              >
                {readerLens === "technical" ? (
                  <>
                    <strong className="text-[var(--ink)]">State gate:</strong> Distance- and
                    HP-constrained candidate weights derived directly from{" "}
                    <code className="font-mono-tech text-xs text-[var(--ink)]">
                      game/boss/defs.ts
                    </code>{" "}
                    keep LLM move selection strictly within deterministic combat frames.
                  </>
                ) : (
                  <>
                    <strong className="text-[var(--ink)]">What this does:</strong> Lets you test
                    how a fast AI decision engine picks a game boss&apos;s next move based on
                    distance and HP, while keeping all combat physics predictable and safe.
                  </>
                )}
              </motion.p>
            </AnimatePresence>
          </div>

          <div role="tablist" aria-label="Boss definitions" className="grid grid-cols-2 gap-1.5">
            {REAL_BOSSES.map((b) => {
              const active = b.id === boss.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBossId(b.id)}
                  className={`relative text-left p-2.5 border transition-colors overflow-hidden ${
                    active
                      ? "border-[var(--flame)]"
                      : "border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={shouldReduce ? undefined : "jev-active-boss"}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[var(--elevated)]"
                    />
                  )}
                  <div className="relative z-10 font-mono-tech text-[10px] font-bold text-[var(--flame)]">
                    {b.name} · {b.hp} HP
                  </div>
                  <div className="relative z-10 text-xs text-[var(--muted)] truncate mt-0.5">{b.title}</div>
                </button>
              );
            })}
          </div>

          <div className="border border-[var(--grid)] bg-[var(--inset)] p-4 space-y-3">
            <div className="flex items-center justify-between font-mono-tech text-[10px]">
              <span className="uppercase tracking-wider text-[var(--muted)]">
                PLAYER DISTANCE (PX)
              </span>
              <span className="font-bold text-[var(--amber)]">{distance} px</span>
            </div>
            <input
              type="range"
              min={0}
              max={520}
              step={10}
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              aria-label="Simulated player distance in pixels"
              className="w-full accent-[var(--flame)]"
            />
            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                aria-pressed={enraged}
                onClick={() => setEnraged((v) => !v)}
                className={`font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 border ${
                  enraged
                    ? "border-[var(--flame)] bg-[var(--flame)] text-[var(--on-flame)] font-bold"
                    : "border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)]"
                }`}
              >
                {enraged ? "Phase 2: Enraged (<50% HP)" : "Phase 1: Normal HP"}
              </button>
              <a
                href="https://github.com/holy-script/jev-fsm-demo"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech text-[10px] font-semibold text-[var(--teal)] hover:underline inline-flex items-center gap-1"
              >
                <span>Repo</span>
                <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="text-xs text-[var(--muted)] border-l-2 border-[var(--amber)] pl-3 leading-relaxed">
            {boss.persona}
          </p>
        </div>

        {/* Right: Valid State Gate Table & Rules Fallback Weights */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={boss.id}
            initial={shouldReduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: shouldReduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-2.5"
          >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--grid)]">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
              SYSTEM-1 CANDIDATE STATES ({boss.states.length})
            </span>
            <span className="font-mono-tech text-[10px] font-bold text-[var(--teal)]">
              TOP PICK: {topChoice?.id} ({topChoice?.pct}%)
            </span>
          </div>

          <div className="space-y-2">
            {scoredStates.map((st) => {
              const isTop = st.id === topChoice?.id;
              return (
                <div
                  key={st.id}
                  className={`border p-3 transition-colors ${
                    isTop
                      ? "border-[var(--flame)] bg-[var(--elevated)]"
                      : "border-[var(--grid)] bg-[var(--inset)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono-tech text-xs font-bold ${
                          isTop ? "text-[var(--flame)]" : "text-[var(--ink)]"
                        }`}
                      >
                        {st.id}
                      </span>
                      <span className="font-mono-tech text-[9px] uppercase px-1.5 py-0.5 border border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)]">
                        {st.kind}
                      </span>
                      {st.range && (
                        <span
                          className={`font-mono-tech text-[9px] px-1.5 py-0.5 border ${
                            st.inRange
                              ? "border-[var(--teal)] text-[var(--teal)]"
                              : "border-[var(--grid)] text-[var(--muted)]"
                          }`}
                        >
                          {st.range[0]}–{st.range[1]}px
                        </span>
                      )}
                    </div>
                    <span className="font-mono-tech text-xs font-bold text-[var(--amber)]">
                      {st.pct}%
                    </span>
                  </div>

                  <div className="h-1.5 w-full bg-[var(--bg)] mt-2 overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${Math.max(4, st.pct)}%`,
                        backgroundColor: isTop
                          ? "var(--flame)"
                          : st.inRange
                          ? "var(--teal)"
                          : "var(--grid)",
                      }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-[11px] text-[var(--muted)]">
                    <span>{st.desc}</span>
                    <span className="font-mono-tech text-[10px] shrink-0">
                      {st.cooldownMs ? `CD ${st.cooldownMs}ms` : "NO CD"}
                      {st.damage ? ` · ${st.damage} DMG` : ""}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </article>
  );
}
