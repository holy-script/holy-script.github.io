import type { Metadata } from "next";
import { LabShowcase } from "@/components/lab/LabShowcase";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "AI, Agents & Engineering Lab: The Fabric MCP hub, QAgent 7-stage pipeline, Jev FSM decision engine & shipped client systems.",
};

export default function LabPage() {
  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <header className="border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
          Engineering Lab
        </span>
        <SplitHeadline as="h1" className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
          AI, Agents &amp; Engineering
        </SplitHeadline>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2">
          Live MCP dashboard, QAgent pipeline, real-time decision routing &amp; shipped systems.
        </p>
      </header>

      <LabShowcase />
    </div>
  );
}
