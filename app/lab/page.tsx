import type { Metadata } from "next";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { LabShowcase } from "@/components/lab/LabShowcase";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { ReaderLensToggle } from "@/components/ui/ReaderLensToggle";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "AI, Agents & Engineering Lab: The Fabric MCP hub, QAgent 7-stage pipeline, Jev FSM decision engine & shipped client systems.",
};

export default function LabPage() {
  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <header className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8">
        <BloomAccent slot="work" assetIdOverride="palash-09" />
        <div className="pr-24 sm:pr-32 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--flame)]">
              Engineering Lab
            </span>
            <SplitHeadline as="h1" className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
              AI, Agents &amp; Engineering
            </SplitHeadline>
            <p className="text-[15px] sm:text-base text-[var(--muted)] max-w-[65ch] mt-2 leading-[1.6]">
              I learn best by building small working systems and seeing how they behave in the real
              world. Explore the interactive demos below to see how they work under the hood.
            </p>
          </div>
          <ReaderLensToggle className="self-start sm:self-end" />
        </div>
      </header>

      <LabShowcase />
    </div>
  );
}
