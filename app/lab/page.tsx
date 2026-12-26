import type { Metadata } from "next";
import { LabShowcase } from "@/components/lab/LabShowcase";

export const metadata: Metadata = {
  title: "Lab — AI Engineering & Prototypes | Palash Johri",
  description:
    "Two-track engineering lab by Palash Johri: AI & Engineering Systems (The Fabric MCP dashboard, QAgent pipeline, Jev FSM decision engine) and Games & Creative Side Quests (Raycast, OpenFOCI, Git Koi, SpriteStack).",
};

export default function LabPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
          Engineering Lab
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
          Live Builds &amp; Prototypes
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2 leading-relaxed">
          Two tracks of real projects I built myself — AI &amp; agent engineering systems first,
          followed by games and hardware side quests. Live embeds mount only on click to keep page
          loads fast on mobile.
        </p>
      </header>

      <LabShowcase />
    </div>
  );
}
