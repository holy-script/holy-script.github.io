import type { Metadata } from "next";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { WorkGallery } from "@/components/work/WorkGallery";

export const metadata: Metadata = {
  title: "Work — Shipped Systems & Case Studies | Palash Johri",
  description:
    "Filterable Bento archive of AI systems, reverse-engineered BLE hardware telemetry, and full-stack SaaS builds by Palash Johri.",
};

export default function WorkPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="relative border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8">
        <BloomAccent slot="work" />
        <div className="pr-14 sm:pr-24">
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            01 // SHIPPED SYSTEMS ARCHIVE
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
            Engineering Case Studies
          </h1>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2 leading-relaxed">
            Production AI agents, clean-room hardware drivers, and commercial SaaS platforms — each
            backed by interactive architecture topologies, telemetry benchmarks, and tradeoffs.
          </p>
        </div>
      </header>

      <WorkGallery />
    </div>
  );
}
