"use client";

import { useState } from "react";
import type { ArchEdge, ArchNode } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
  title: string;
}

function getToneColor(tone?: ArchNode["tone"]): string {
  if (tone === "teal") return "var(--teal)";
  if (tone === "amber") return "var(--amber)";
  return "var(--flame)";
}

export function ArchitectureDiagram({ nodes, edges, title }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="border border-[var(--grid)] bg-[var(--surface)]">
      <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
          INTERACTIVE SYSTEM TOPOLOGY // CLICK NODE TO INSPECT
        </span>
        <span className="font-mono-tech text-[10px] text-[var(--muted)]">
          {nodes.length} NODES · {edges.length} PATHS
        </span>
      </div>

      {/* Responsive SVG Topology Canvas */}
      <div className="p-4 sm:p-6 bg-[var(--bg)] overflow-x-auto">
        <svg
          viewBox="0 0 720 215"
          className="w-full min-w-[540px] h-auto"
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
          </defs>

          {/* Edges */}
          {edges.map((edge) => {
            const src = nodeMap.get(edge.from);
            const dst = nodeMap.get(edge.to);
            if (!src || !dst) return null;

            const x1 = src.x + 148;
            const y1 = src.y + 30;
            const x2 = dst.x;
            const y2 = dst.y + 30;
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
                  markerEnd="url(#arch-arrow)"
                />
                <rect
                  x={midX - 28}
                  y={(y1 + y2) / 2 - 9}
                  width="56"
                  height="16"
                  fill="var(--inset)"
                  stroke="var(--grid)"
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
          {nodes.map((node) => {
            const selected = activeNode?.id === node.id;
            const tone = getToneColor(node.tone);
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
              >
                <rect
                  width="148"
                  height="60"
                  fill={selected ? "var(--elevated)" : "var(--surface)"}
                  stroke={selected ? tone : "var(--grid)"}
                  strokeWidth={selected ? 2 : 1}
                />
                <rect width="148" height="3" fill={tone} />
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
      </div>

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
