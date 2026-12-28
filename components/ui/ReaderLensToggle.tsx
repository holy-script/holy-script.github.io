"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSite, type ReaderLens } from "@/components/providers/SiteProviders";
import { trackIntent } from "@/lib/analytics";

const OPTIONS: Array<{ id: ReaderLens; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "technical", label: "Technical" },
];

export function ReaderLensToggle({ className = "" }: { className?: string }) {
  const { readerLens, setReaderLens } = useSite();
  const shouldReduce = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Reading depth"
      data-reader-lens-toggle="true"
      className={`inline-flex items-center p-0.5 rounded-[var(--pill-radius)] border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-md shrink-0 ${className}`}
    >
      {OPTIONS.map((opt) => {
        const active = readerLens === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => {
              if (opt.id !== readerLens) {
                trackIntent("reader_lens_switch", { lens: opt.id });
              }
              setReaderLens(opt.id);
            }}
            className={`relative font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 min-h-[32px] rounded-[var(--pill-radius)] transition-colors ${
              active
                ? "bg-[var(--flame)] text-[var(--on-flame)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={shouldReduce ? undefined : "reader-lens-pill"}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                aria-hidden="true"
                className="absolute inset-0 rounded-[var(--pill-radius)] bg-[var(--flame)]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
