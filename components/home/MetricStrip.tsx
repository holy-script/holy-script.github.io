"use client";

import { CountUpMetric } from "@/components/motion/CountUpMetric";

export interface OutcomeMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  tone: "flame" | "amber" | "teal" | "ink";
}

export const HOME_OUTCOME_METRICS: OutcomeMetric[] = [
  {
    value: 3,
    label: "Enterprise AI Modules Shipped",
    tone: "flame",
  },
  {
    value: 5,
    label: "Languages Live in Production SaaS",
    tone: "amber",
  },
  {
    value: 419,
    suffix: "+",
    label: "Automated Tests Passing",
    tone: "teal",
  },
  {
    value: 13,
    label: "Live AI Assistant Tools Built",
    tone: "ink",
  },
];

const TONE_CLASS: Record<OutcomeMetric["tone"], string> = {
  flame: "text-[var(--flame)]",
  amber: "text-[var(--amber)]",
  teal: "text-[var(--teal)]",
  ink: "text-[var(--ink)]",
};

interface MetricStripProps {
  metrics?: OutcomeMetric[];
  className?: string;
}

export function MetricStrip({
  metrics = HOME_OUTCOME_METRICS,
  className = "",
}: MetricStripProps) {
  return (
    <div
      data-metric-strip="true"
      className={`grid grid-cols-2 md:grid-cols-4 gap-6 ${className}`}
    >
      {metrics.map((metric) => (
        <div key={metric.label} className="space-y-1.5">
          <div className={`font-display text-3xl sm:text-4xl ${TONE_CLASS[metric.tone]}`}>
            <CountUpMetric
              value={metric.value}
              prefix={metric.prefix}
              suffix={metric.suffix}
            />
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)] leading-snug">
            {metric.label}
          </div>
        </div>
      ))}
    </div>
  );
}
