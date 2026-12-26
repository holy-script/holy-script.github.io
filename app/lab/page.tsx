import type { Metadata } from "next";
import { LabShowcase } from "@/components/lab/LabShowcase";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Two-track engineering lab: The Fabric MCP hub, QAgent pipeline, Jev FSM decision engine, Raycast, OpenFOCI, Git Koi & SpriteStack.",
};

export default function LabPage() {
  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <header className="border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
          Lab
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
          Live Builds &amp; Prototypes
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2">
          AI &amp; agent systems first, games &amp; hardware side quests second. Click-to-launch embeds keep mobile fast.
        </p>
      </header>

      <LabShowcase />
    </div>
  );
}
