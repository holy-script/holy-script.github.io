"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ArchEdge, ArchNode, CaseStudy } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/interactive/ArchitectureDiagram";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyStoryFlowProps {
  title: string;
  problem: string;
  architectureSummary: string;
  impactSummary: string;
  tradeoffs: CaseStudy["tradeoffs"];
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export function CaseStudyStoryFlow({
  title,
  problem,
  architectureSummary,
  impactSummary,
  tradeoffs,
  nodes,
  edges,
}: CaseStudyStoryFlowProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const beatRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeNodeId, setActiveNodeId] = useState<string>(nodes[0]?.id ?? "");

  const beats = [
    {
      index: 0,
      label: "01 · Problem",
      tone: "text-[var(--amber)]",
      borderTone: "border-[var(--amber)]",
      body: problem,
      targetNodeId: nodes[0]?.id ?? "",
    },
    {
      index: 1,
      label: "02 · Architecture",
      tone: "text-[var(--flame)]",
      borderTone: "border-[var(--flame)]",
      body: architectureSummary,
      targetNodeId: nodes[Math.min(1, nodes.length - 1)]?.id ?? "",
    },
    {
      index: 2,
      label: "03 · Verified Impact",
      tone: "text-[var(--teal)]",
      borderTone: "border-[var(--teal)]",
      body: impactSummary,
      targetNodeId: nodes[Math.min(2, nodes.length - 1)]?.id ?? "",
    },
    {
      index: 3,
      label: "04 · Engineering Tradeoffs",
      tone: "text-[var(--amber)]",
      borderTone: "border-[var(--amber)]",
      body: null,
      targetNodeId: nodes[Math.min(3, nodes.length - 1)]?.id ?? "",
    },
  ];

  useGSAP(
    () => {
      if (!wrapRef.current || nodes.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const triggers: ScrollTrigger[] = [];

        beatRefs.current.forEach((el, idx) => {
          if (!el) return;
          const nodeId = beats[idx]?.targetNodeId;
          if (!nodeId) return;
          const st = ScrollTrigger.create({
            trigger: el,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => setActiveNodeId(nodeId),
            onEnterBack: () => setActiveNodeId(nodeId),
          });
          triggers.push(st);
        });

        return () => {
          triggers.forEach((t) => t.kill());
        };
      });

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [nodes.length] }
  );

  return (
    <section
      ref={wrapRef}
      aria-label="Case study story and architecture"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
    >
      {/* Left: Scroll-linked Narrative Beats */}
      <div className="lg:col-span-5 space-y-4">
        {beats.map((beat) => {
          const isLinked = activeNodeId === beat.targetNodeId;
          return (
            <div
              key={beat.label}
              ref={(el) => {
                beatRefs.current[beat.index] = el;
              }}
              onClick={() => {
                if (beat.targetNodeId) setActiveNodeId(beat.targetNodeId);
              }}
              className={`cursor-pointer border bg-[var(--surface)] p-5 sm:p-6 transition-colors duration-200 ${
                isLinked ? `${beat.borderTone} bg-[var(--elevated)]` : "border-[var(--grid)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono-tech text-[10px] font-bold uppercase tracking-widest ${beat.tone}`}
                >
                  {beat.label}
                </span>
                <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--muted)]">
                  node 0{Math.min(beat.index + 1, nodes.length)}
                </span>
              </div>

              {beat.body ? (
                <p className="text-sm text-[var(--muted)] mt-2.5 leading-relaxed">{beat.body}</p>
              ) : (
                <div className="mt-3 space-y-2.5">
                  {tradeoffs.map((t) => (
                    <div
                      key={t.decision}
                      className="border border-[var(--grid)] bg-[var(--inset)] p-3.5"
                    >
                      <h3 className="font-display text-base text-[var(--ink)]">{t.decision}</h3>
                      <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
                        {t.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right: Sticky Scroll-Linked Interactive Architecture Diagram */}
      <div className="lg:col-span-7 lg:sticky lg:top-24 max-h-[calc(100svh-112px)] overflow-y-auto no-scrollbar">
        <ArchitectureDiagram
          nodes={nodes}
          edges={edges}
          title={title}
          activeNodeId={activeNodeId}
          onSelectNode={setActiveNodeId}
        />
      </div>
    </section>
  );
}
