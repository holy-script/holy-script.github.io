import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  tone?: "flame" | "amber" | "teal";
  as?: "h1" | "h2";
  scrollTriggered?: boolean;
  className?: string;
}

const TONE_TEXT: Record<"flame" | "amber" | "teal", string> = {
  flame: "text-[var(--flame)]",
  amber: "text-[var(--amber)]",
  teal: "text-[var(--teal)]",
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionHref,
  tone = "flame",
  as = "h2",
  scrollTriggered = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[var(--grid)] ${className}`}
    >
      <div className="space-y-1">
        <span
          className={`font-mono-tech text-xs font-semibold uppercase tracking-wider block ${TONE_TEXT[tone]}`}
        >
          {eyebrow}
        </span>
        <SplitHeadline
          as={as}
          scrollTriggered={scrollTriggered}
          className={
            as === "h1"
              ? "font-display text-4xl sm:text-5xl xl:text-[56px] leading-[1.06] tracking-[-0.03em] text-[var(--ink)]"
              : "font-display text-2xl sm:text-3xl xl:text-[36px] leading-[1.12] tracking-[-0.025em] text-[var(--ink)]"
          }
        >
          {title}
        </SplitHeadline>
        {subtitle && (
          <p className="text-[15px] sm:text-base text-[var(--muted)] leading-[1.6] max-w-[60ch]">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className={`tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider ${TONE_TEXT[tone]} hover:underline inline-flex items-center gap-1.5 shrink-0`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
