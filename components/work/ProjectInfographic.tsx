"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Clock, Download, FileImage, Sparkles } from "lucide-react";
import {
  PROJECT_INFOGRAPHICS,
  getInfographicAssetPaths,
  type CoreInfographicSlug,
  type InfographicAccent,
} from "@/data/infographics";
import { assetPath } from "@/lib/assets";

const ACCENT_HEX: Record<InfographicAccent, string> = {
  flame: "var(--flame)",
  amber: "var(--amber)",
  teal: "var(--teal)",
};

const ACCENT_TEXT: Record<InfographicAccent, string> = {
  flame: "text-[var(--flame)]",
  amber: "text-[var(--amber)]",
  teal: "text-[var(--teal)]",
};

function isCoreSlug(slug: string): slug is CoreInfographicSlug {
  return Object.prototype.hasOwnProperty.call(PROJECT_INFOGRAPHICS, slug);
}

export function ProjectInfographic({ slug }: { slug: string }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const shouldReduce = useReducedMotion();

  if (!isCoreSlug(slug)) return null;

  const spec = PROJECT_INFOGRAPHICS[slug];
  const paths = getInfographicAssetPaths(spec.slug);
  const svgHref = assetPath(paths.svg);
  const pngHref = assetPath(paths.png);
  const activeNode = spec.nodes[selectedIndex] ?? spec.nodes[0];

  return (
    <section
      data-project-infographic="true"
      data-infographic-slug={spec.slug}
      aria-labelledby={`infographic-heading-${spec.slug}`}
      className="border border-[var(--grid)] bg-[var(--surface)] paper-matte overflow-hidden"
    >
      {/* Top Accent Bar */}
      <div
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--amber) 0%, var(--flame) 50%, var(--teal) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="p-5 sm:p-7 space-y-6">
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>5-Second Visual Overview · {spec.code}</span>
            </div>
            <h2
              id={`infographic-heading-${spec.slug}`}
              className="font-display text-2xl sm:text-[28px] leading-[1.15] text-[var(--ink)]"
            >
              How {spec.title} Works
            </h2>
            <p className="text-sm sm:text-[15px] text-[var(--muted)] leading-relaxed">
              {spec.subtitle}
            </p>
          </div>
          <span className="font-mono-tech text-xs px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
            Theme-Aware · Interactive
          </span>
        </div>

        {/* Layer 1: Before -> After Visual Bar */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-stretch">
          <div className="border border-[var(--grid)] bg-[var(--inset)] p-4 flex items-start gap-3">
            <div className="w-8 h-8 shrink-0 border border-[var(--grid)] bg-[var(--surface)] flex items-center justify-center text-[var(--amber)]">
              <Clock className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--amber)]">
                Before
              </div>
              <div className="text-sm sm:text-[15px] font-medium text-[var(--muted)] mt-0.5 leading-snug">
                {spec.before}
              </div>
            </div>
          </div>

          <div
            className="hidden md:flex items-center justify-center px-1 text-[var(--teal)]"
            aria-hidden="true"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={2} />
          </div>

          <div className="border border-[var(--teal)] bg-[var(--elevated)] p-4 flex items-start gap-3">
            <div className="w-8 h-8 shrink-0 border border-[var(--teal)] bg-[var(--surface)] flex items-center justify-center text-[var(--teal)]">
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
                Shipped
              </div>
              <div className="text-sm sm:text-[15px] font-semibold text-[var(--ink)] mt-0.5 leading-snug">
                {spec.after}
              </div>
            </div>
          </div>
        </div>

        {/* Layer 2: Animated SVG System Flow Graphic */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
              System Flow · Select any stage for detail
            </span>
            <span className="font-mono-tech text-xs text-[var(--teal)]">
              Stage {activeNode.step} / 04
            </span>
          </div>

          {/* Desktop/Tablet Animated Vector Flow */}
          <div className="hidden md:block border border-[var(--grid)] bg-[var(--bg)] p-3 overflow-hidden">
            <svg
              viewBox="0 0 1120 176"
              className="w-full h-auto block"
              role="group"
              aria-label={`${spec.title} 4-stage interactive architecture flow`}
            >
              <defs>
                <marker
                  id={`pi-arrow-flame-${spec.slug}`}
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1 L 8 5 L 1 9 z" fill="var(--flame)" />
                </marker>
                <marker
                  id={`pi-arrow-teal-${spec.slug}`}
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1 L 8 5 L 1 9 z" fill="var(--teal)" />
                </marker>
              </defs>

              {spec.nodes.map((node, i) => {
                const nodeW = 244;
                const gap = 48;
                const x = i * (nodeW + gap);
                const y = 20;
                const h = 136;
                const isSelected = i === selectedIndex;
                const strokeColor = isSelected ? ACCENT_HEX[node.accent] : "var(--grid)";
                const fillColor = isSelected ? "var(--elevated)" : "var(--surface)";
                const arrowColor = i === 2 ? "var(--teal)" : "var(--flame)";
                const markerId =
                  i === 2
                    ? `url(#pi-arrow-teal-${spec.slug})`
                    : `url(#pi-arrow-flame-${spec.slug})`;

                return (
                  <g key={node.id}>
                    {i < 3 && (
                      <g aria-hidden="true">
                        <line
                          x1={x + nodeW + 4}
                          y1={y + h / 2}
                          x2={x + nodeW + gap - 8}
                          y2={y + h / 2}
                          stroke="var(--grid)"
                          strokeWidth="2.5"
                        />
                        <line
                          x1={x + nodeW + 4}
                          y1={y + h / 2}
                          x2={x + nodeW + gap - 8}
                          y2={y + h / 2}
                          stroke={arrowColor}
                          strokeWidth="2.5"
                          className="arch-flyline"
                          markerEnd={markerId}
                        />
                      </g>
                    )}

                    <g
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedIndex(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedIndex(i);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={x}
                        y={y}
                        width={nodeW}
                        height={h}
                        rx="8"
                        fill={fillColor}
                        stroke={strokeColor}
                        strokeWidth={isSelected ? 2 : 1.25}
                      />
                      <rect
                        x={x}
                        y={y}
                        width={nodeW}
                        height="4"
                        rx="2"
                        fill={ACCENT_HEX[node.accent]}
                      />
                      <rect
                        x={x + 16}
                        y={y + 18}
                        width="40"
                        height="22"
                        rx="4"
                        fill="var(--inset)"
                        stroke={ACCENT_HEX[node.accent]}
                        strokeWidth="1"
                        strokeOpacity="0.6"
                      />
                      <text
                        x={x + 36}
                        y={y + 33}
                        textAnchor="middle"
                        fill={ACCENT_HEX[node.accent]}
                        fontFamily="var(--font-mono)"
                        fontSize="12"
                        fontWeight="700"
                      >
                        {node.step}
                      </text>
                      <circle
                        cx={x + nodeW - 22}
                        cy={y + 29}
                        r="4"
                        fill={ACCENT_HEX[node.accent]}
                      />
                      <text
                        x={x + nodeW / 2}
                        y={y + 78}
                        textAnchor="middle"
                        fill="var(--ink)"
                        fontFamily="var(--font-display)"
                        fontSize="17"
                        fontWeight="700"
                      >
                        {node.title}
                      </text>
                      <text
                        x={x + nodeW / 2}
                        y={y + 106}
                        textAnchor="middle"
                        fill="var(--muted)"
                        fontFamily="var(--font-mono)"
                        fontSize="12"
                      >
                        {node.subtitle}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Stacked Interactive Flow */}
          <div className="grid grid-cols-1 gap-2 md:hidden">
            {spec.nodes.map((node, i) => {
              const isSelected = i === selectedIndex;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedIndex(i)}
                  aria-pressed={isSelected}
                  className={`w-full text-left border p-3.5 transition-colors flex items-center justify-between gap-3 ${
                    isSelected
                      ? "border-[var(--flame)] bg-[var(--elevated)]"
                      : "border-[var(--grid)] bg-[var(--inset)]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className={`font-mono-tech text-xs font-bold ${ACCENT_TEXT[node.accent]}`}>
                      {node.step} · {node.subtitle}
                    </div>
                    <div className="font-display text-base font-bold text-[var(--ink)] mt-0.5">
                      {node.title}
                    </div>
                  </div>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: ACCENT_HEX[node.accent] }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Active Stage Caption Bar */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeNode.id}
              initial={shouldReduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: shouldReduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="border border-[var(--grid)] bg-[var(--inset)] px-4 py-3 flex flex-wrap items-center gap-2 text-sm"
            >
              <span
                className={`font-mono-tech text-xs font-bold uppercase tracking-wider shrink-0 ${ACCENT_TEXT[activeNode.accent]}`}
              >
                [{activeNode.step}] {activeNode.title}:
              </span>
              <span className="text-[var(--ink)] leading-snug">{activeNode.detail}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Layer 3: Outcome Highlights + Direct Asset Export Row */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {spec.outcomes.map((outcome) => (
              <div
                key={outcome.value}
                className="border border-[var(--grid)] bg-[var(--inset)] p-4 flex items-start gap-3"
              >
                <span
                  className="w-1 self-stretch shrink-0"
                  style={{ backgroundColor: ACCENT_HEX[outcome.accent] }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] leading-tight">
                    {outcome.value}
                  </div>
                  <div className="font-mono-tech text-xs text-[var(--muted)] mt-1">
                    {outcome.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--grid)]">
            <span className="font-mono-tech text-xs text-[var(--muted)]">{spec.footerNote}</span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={svgHref}
                download={`${spec.slug}-infographic.svg`}
                className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-3.5 py-2 min-h-[38px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] hover:text-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Download Infographic SVG</span>
              </a>
              <a
                href={pngHref}
                download={`${spec.slug}-infographic.png`}
                className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-3.5 py-2 min-h-[38px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--teal)] hover:text-[var(--teal)] text-[var(--ink)] inline-flex items-center gap-1.5"
              >
                <FileImage className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Download PNG</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
