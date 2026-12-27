"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Layers, Network } from "lucide-react";
import type { ArchEdge, ArchNode } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
  title: string;
  activeNodeId?: string;
  onSelectNode?: (id: string) => void;
}

function getToneColor(tone?: ArchNode["tone"]): string {
  if (tone === "teal") return "var(--teal)";
  if (tone === "amber") return "var(--amber)";
  return "var(--flame)";
}

export function ArchitectureDiagram({
  nodes,
  edges,
  title,
  activeNodeId,
  onSelectNode,
}: ArchitectureDiagramProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const shouldReduce = useReducedMotion();
  const [internalSelectedId, setInternalSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const [exploded, setExploded] = useState(false);
  const [depth, setDepth] = useState(70);
  const selectedId = activeNodeId ?? internalSelectedId;
  const setSelectedId = (id: string) => {
    setInternalSelectedId(id);
    onSelectNode?.(id);
  };
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });
  const scrollScale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.985, 1, 0.99]);
  const scrollY = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [10, 0, -6]);

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const ratio = depth / 100;

  return (
    <div ref={wrapRef} className="border border-[var(--grid)] bg-[var(--surface)]">
      <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
          INTERACTIVE SYSTEM TOPOLOGY // {exploded ? "EXPLODED STACK" : "FLAT TOPOLOGY"}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {exploded && (
            <label className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--muted)]">
              <span>DEPTH</span>
              <input
                type="range"
                min={20}
                max={100}
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                aria-label="Exploded stack separation depth"
                className="w-20 accent-[var(--flame)]"
              />
            </label>
          )}
          <div
            role="group"
            aria-label="Architecture view mode"
            className="inline-flex border border-[var(--grid)] bg-[var(--bg)]"
          >
            <button
              type="button"
              aria-pressed={!exploded}
              onClick={() => setExploded(false)}
              className={`font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 min-h-[28px] inline-flex items-center gap-1 ${
                !exploded
                  ? "bg-[var(--elevated)] text-[var(--ink)] font-bold"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <Network className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              <span>Flat</span>
            </button>
            <button
              type="button"
              aria-pressed={exploded}
              onClick={() => setExploded(true)}
              className={`font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 min-h-[28px] inline-flex items-center gap-1 border-l border-[var(--grid)] ${
                exploded
                  ? "bg-[var(--elevated)] text-[var(--flame)] font-bold"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <Layers className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              <span>Exploded</span>
            </button>
          </div>
          <span className="font-mono-tech text-[10px] text-[var(--muted)] hidden md:inline">
            {nodes.length} NODES · {edges.length} PATHS
          </span>
        </div>
      </div>

      {/* Responsive SVG Topology Canvas (scroll-scrubbed GPU transform on desktop) */}
      <motion.div
        style={shouldReduce ? undefined : { scale: scrollScale, y: scrollY }}
        tabIndex={0}
        aria-label={`${title} scrollable architecture diagram`}
        className="p-4 sm:p-6 bg-[var(--bg)] overflow-x-auto will-change-transform"
      >
        <svg
          viewBox={exploded ? "0 -18 760 270" : "0 0 720 215"}
          className="w-full min-w-[540px] h-auto transition-all duration-300"
          role="img"
          aria-label={`${title} interactive architecture flow diagram`}
        >
          <defs>
            <marker
              id="arch-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L6,3 z" fill="var(--muted)" />
            </marker>
            <marker
              id="arch-arrow-hot"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L6,3 z" fill="var(--flame)" />
            </marker>
          </defs>

          {/* Edges + animated fly-lines */}
          {edges.map((edge) => {
            const src = nodeMap.get(edge.from);
            const dst = nodeMap.get(edge.to);
            if (!src || !dst) return null;

            const srcIdx = nodes.findIndex((n) => n.id === src.id);
            const dstIdx = nodes.findIndex((n) => n.id === dst.id);
            const sShiftX = exploded ? (srcIdx - 1.5) * 14 * ratio : 0;
            const sShiftY = exploded ? (srcIdx % 2 === 0 ? -12 : 16) * ratio : 0;
            const dShiftX = exploded ? (dstIdx - 1.5) * 14 * ratio : 0;
            const dShiftY = exploded ? (dstIdx % 2 === 0 ? -12 : 16) * ratio : 0;

            const x1 = src.x + sShiftX + 148;
            const y1 = src.y + sShiftY + 30;
            const x2 = dst.x + dShiftX;
            const y2 = dst.y + dShiftY + 30;
            const midX = (x1 + x2) / 2;
            const pathD = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
            const isHighlighted =
              activeNode && (activeNode.id === edge.from || activeNode.id === edge.to);

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isHighlighted ? "var(--flame)" : "var(--grid)"}
                  strokeWidth={isHighlighted ? 2 : 1.5}
                  markerEnd={isHighlighted ? "url(#arch-arrow-hot)" : "url(#arch-arrow)"}
                />
                {isHighlighted && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke="var(--amber)"
                    strokeWidth={2}
                    strokeLinecap="round"
                    className="arch-flyline"
                    opacity={0.9}
                  />
                )}
                <rect
                  x={midX - 28}
                  y={(y1 + y2) / 2 - 9}
                  width="56"
                  height="16"
                  fill="var(--inset)"
                  stroke={isHighlighted ? "var(--flame)" : "var(--grid)"}
                />
                <text
                  x={midX}
                  y={(y1 + y2) / 2 + 2}
                  textAnchor="middle"
                  fill={isHighlighted ? "var(--amber)" : "var(--muted)"}
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node, idx) => {
            const selected = activeNode?.id === node.id;
            const tone = getToneColor(node.tone);
            const shiftX = exploded ? (idx - 1.5) * 14 * ratio : 0;
            const shiftY = exploded ? (idx % 2 === 0 ? -12 : 16) * ratio : 0;
            const layerLabel = `L${idx + 1}`;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x + shiftX}, ${node.y + shiftY})`}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
                style={{ transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)" }}
              >
                {exploded && (
                  <rect
                    x={8 * ratio}
                    y={10 * ratio}
                    width="148"
                    height="60"
                    fill="var(--inset)"
                    stroke="var(--grid)"
                    strokeDasharray="4 3"
                    opacity={0.65}
                  />
                )}
                <rect
                  width="148"
                  height="60"
                  fill={selected ? "var(--elevated)" : "var(--surface)"}
                  stroke={selected ? tone : "var(--grid)"}
                  strokeWidth={selected ? 2 : 1}
                />
                {selected && (
                  <rect
                    x="-3"
                    y="-3"
                    width="154"
                    height="66"
                    fill="none"
                    stroke={tone}
                    strokeWidth="1"
                    opacity="0.45"
                    className="pointer-events-none"
                  />
                )}
                <rect width="148" height="3" fill={tone} />
                {exploded && (
                  <text
                    x="138"
                    y="16"
                    textAnchor="end"
                    fill={tone}
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                  >
                    {layerLabel}
                  </text>
                )}
                <text
                  x="10"
                  y="24"
                  fill="var(--ink)"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-display)"
                >
                  {node.label}
                </text>
                <text
                  x="10"
                  y="43"
                  fill="var(--muted)"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* Keyboard-Accessible Node Selector Pills + Inspector Readout */}
      <div className="border-t border-[var(--grid)] bg-[var(--inset)] p-4 flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Architecture components">
          {nodes.map((node) => {
            const selected = activeNode?.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedId(node.id)}
                className={`font-mono-tech text-[11px] px-2.5 py-1.5 min-h-[32px] border transition-colors ${
                  selected
                    ? "border-[var(--flame)] bg-[var(--surface)] text-[var(--ink)] font-bold"
                    : "border-[var(--grid)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {node.label}
              </button>
            );
          })}
        </div>

        {activeNode && (
          <div className="border border-[var(--grid)] bg-[var(--surface)] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
            <div className="md:col-span-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--amber)]">
                COMPONENT // {activeNode.label}
              </div>
              <div className="font-mono-tech text-xs text-[var(--teal)] mt-1">
                {activeNode.protocol}
              </div>
            </div>
            <p className="md:col-span-8 text-sm text-[var(--muted)] leading-relaxed">
              {activeNode.responsibility}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
