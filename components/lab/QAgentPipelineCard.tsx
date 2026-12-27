"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ShieldCheck, Zap } from "lucide-react";
import { useSite } from "@/components/providers/SiteProviders";

interface PipelineStep {
  id: string;
  label: string;
  engine: "deterministic" | "jev" | "bedrock";
  latency: string;
  summary: string;
  detail: string;
}

// Grounded verbatim in /Users/holyscript/Desktop/projects/QAgent/README.md
const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: "plan",
    label: "1. plan",
    engine: "bedrock",
    latency: "Director",
    summary: "Synthesizes Markdown test steps & acceptance criteria into graph tasks.",
    detail: "AWS Bedrock Claude Sonnet 4 parses requirements, UX flows, and encrypted credential placeholders (Fernet).",
  },
  {
    id: "observe",
    label: "2. observe",
    engine: "deterministic",
    latency: "Playwright",
    summary: "Captures DOM snapshot and stamps interactive nodes with data-qagent-id.",
    detail: "Runs inside pinned Chromium sandbox with zero selector brittleness and automatic sensitive value redaction.",
  },
  {
    id: "decide",
    label: "3. decide",
    engine: "jev",
    latency: "~300ms",
    summary: "Selects target element via TypeSafe AI Jev; escalates ambiguous states to Sonnet 4.",
    detail: "Fast-path dual-engine routing avoids slow, costly pure-vision LLM calls on routine clicks and inputs.",
  },
  {
    id: "gate",
    label: "4. gate",
    engine: "deterministic",
    latency: "Guardrail",
    summary: "Validates action schema, allowed targets, and symbolic secret tokens.",
    detail: "Fernet-encrypted credentials stay masked as [hidden] across prompts, logs, and HAR network dumps.",
  },
  {
    id: "act",
    label: "5. act",
    engine: "deterministic",
    latency: "CDP",
    summary: "Executes click/fill/navigation and logs the decision to an immutable tape.",
    detail: "Every step is recorded to the deterministic replay ledger (`decisions`, `model_calls`) for zero-LLM CI runs.",
  },
  {
    id: "settle",
    label: "6. settle",
    engine: "deterministic",
    latency: "DOM Idle",
    summary: "Waits for network quiescence, animations, and route transitions to stabilize.",
    detail: "Captures WebM video frame, Playwright trace archive, and console/network diagnostics on every step.",
  },
  {
    id: "verify",
    label: "7. verify",
    engine: "bedrock",
    latency: "Assert + Heal",
    summary: "Checks assertions + runs Axe WCAG a11y audit; triggers self-healing on drift.",
    detail: "Streams graph transition state live over SSE to the Next.js + @xyflow/react observability dashboard.",
  },
];

export function QAgentPipelineCard() {
  const [selectedId, setSelectedId] = useState<string>("decide");
  const { readerLens } = useSite();
  const shouldReduce = useReducedMotion();
  const active = PIPELINE_STEPS.find((s) => s.id === selectedId) ?? PIPELINE_STEPS[2];

  const badgeClass =
    active.engine === "jev"
      ? "border-[var(--teal)] text-[var(--teal)]"
      : active.engine === "bedrock"
        ? "border-[var(--amber)] text-[var(--amber)]"
        : "border-[var(--grid)] text-[var(--muted)]";

  return (
    <article className="border border-[var(--grid)] bg-[var(--surface)] overflow-hidden">
      <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            QAgent · Dual-Engine QA Execution Pipeline
          </span>
        </div>
        <span className="font-mono-tech text-[10px] text-[var(--teal)]">
          LangGraph + Playwright + AWS Bedrock
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl text-[var(--ink)]">
              Self-Healing Browser QA State Machine
            </h3>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={readerLens}
                initial={shouldReduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: shouldReduce ? 0 : 0.18 }}
                className="text-[15px] text-[var(--muted)] mt-1 max-w-2xl leading-[1.6]"
              >
                {readerLens === "technical" ? (
                  <>
                    <strong className="text-[var(--ink)]">Architecture:</strong> LangGraph state
                    machine routing routine DOM decisions through TypeSafe AI Jev (~300ms) and
                    escalating ambiguous steps to Bedrock Claude Sonnet 4 with Fernet secret
                    masking.
                  </>
                ) : (
                  <>
                    <strong className="text-[var(--ink)]">What this does:</strong> Instead of
                    breaking on tiny UI changes, QAgent watches a web app step by step and recovers
                    automatically. Click any of the 7 stages below to inspect the loop.
                  </>
                )}
              </motion.p>
            </AnimatePresence>
          </div>
          <a
            href="https://github.com/holy-script/QAgent"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 min-h-[34px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--teal)] inline-flex items-center gap-1 shrink-0"
          >
            <span>holy-script/QAgent</span>
            <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        {/* 7-Stage Pipeline Selector */}
        <div
          role="tablist"
          aria-label="QAgent execution stages"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5"
        >
          {PIPELINE_STEPS.map((step) => {
            const selected = step.id === active.id;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedId(step.id)}
                className={`relative text-left p-2.5 border transition-colors overflow-hidden ${
                  selected
                    ? "border-[var(--flame)]"
                    : "border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--border-strong)]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={shouldReduce ? undefined : "qagent-active-tab"}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-0 bg-[var(--elevated)]"
                  />
                )}
                <div
                  className={`relative z-10 font-mono-tech text-[11px] font-bold ${
                    selected ? "text-[var(--flame)]" : "text-[var(--ink)]"
                  }`}
                >
                  {step.label}
                </div>
                <div className="relative z-10 font-mono-tech text-[9px] text-[var(--muted)] mt-0.5 uppercase tracking-wider">
                  {step.latency}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Inspector */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={shouldReduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: shouldReduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border border-[var(--grid)] bg-[var(--inset)] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
          >
            <div className="md:col-span-4 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-xs font-bold text-[var(--ink)] uppercase">
                  Stage {active.label}
                </span>
                <span className={`font-mono-tech text-[9px] uppercase px-1.5 py-0.5 border bg-[var(--surface)] ${badgeClass}`}>
                  {active.engine} · {active.latency}
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--muted)]">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Fernet secret masking active</span>
              </div>
            </div>
            <div className="md:col-span-8 space-y-1.5">
              <p className="text-sm font-medium text-[var(--ink)]">{active.summary}</p>
              <p className="text-xs text-[var(--muted)] leading-relaxed">{active.detail}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </article>
  );
}
