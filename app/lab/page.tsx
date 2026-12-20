import type { Metadata } from "next";
import { MathCurveStudio } from "@/components/lab/MathCurveStudio";
import { MarkovGridLab } from "@/components/lab/MarkovGridLab";
import { GameJuiceSandbox } from "@/components/lab/GameJuiceSandbox";

export const metadata: Metadata = {
  title: "Lab — Creative Coding & Telemetry Experiments | Palash Johri",
  description:
    "Interactive creative-coding playground: Parametric Math-Curve Studio, MarkovJunior Grid Rewriter, and Game-Juice Telemetry Sandbox.",
};

export default function LabPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
          03 // CREATIVE CODING PLAYGROUND
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
          Interactive Systems Lab
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2 leading-relaxed">
          Three live browser experiments exploring mathematical curves, probabilistic grid
          rewriting (MarkovJunior), and tactile telemetry feedback.
        </p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <MathCurveStudio />
        <MarkovGridLab />
      </div>

      <GameJuiceSandbox />
    </div>
  );
}
