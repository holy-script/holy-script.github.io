import type { Metadata } from "next";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { WorkGallery } from "@/components/work/WorkGallery";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { ReaderLensToggle } from "@/components/ui/ReaderLensToggle";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Core enterprise AI, agentic workflows, and full-stack SaaS case studies plus hardware side quests by Palash Johri.",
};

export default function WorkPage() {
  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <header className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8">
        <BloomAccent slot="work" assetIdOverride="palash-sea-sprig" />
        <div className="pr-24 sm:pr-32 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
              Selected Work
            </span>
            <SplitHeadline as="h1" className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
              Case Studies
            </SplitHeadline>
            <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2">
              Enterprise AI platforms, agentic workflows, and production SaaS, plus side quests.
            </p>
          </div>
          <ReaderLensToggle className="self-start sm:self-end" />
        </div>
      </header>

      <WorkGallery />
    </div>
  );
}
