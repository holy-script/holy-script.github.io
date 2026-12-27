import type { ReactNode } from "react";

export type PillVariant = "default" | "flame" | "teal" | "amber";

interface PillProps {
  children: ReactNode;
  variant?: PillVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<PillVariant, string> = {
  default: "border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]",
  flame: "border-[var(--flame)]/45 bg-[var(--inset)] text-[var(--flame)]",
  teal: "border-[var(--teal)]/45 bg-[var(--inset)] text-[var(--teal)]",
  amber: "border-[var(--amber)]/45 bg-[var(--inset)] text-[var(--amber)]",
};

export function Pill({ children, variant = "default", className = "" }: PillProps) {
  return (
    <span
      className={`font-mono-tech text-xs leading-none px-2.5 py-1 border inline-flex items-center gap-1.5 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
