import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Pill } from "@/components/ui/Pill";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { DeliveryPillarsCard } from "@/components/home/DeliveryPillarsCard";
import { MetricStrip } from "@/components/home/MetricStrip";
import { QAgentPipelineCard } from "@/components/lab/QAgentPipelineCard";
import { AvailabilityBadge } from "@/components/contact/AvailabilityBadge";
import { ProjectDemoMedia } from "@/components/work/ProjectDemoMedia";
import { ProjectInfographic } from "@/components/work/ProjectInfographic";

export const metadata: Metadata = {
  title: "Styleguide",
  description: "Isolated design system primitives and component specimen workbench.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StyleguidePage() {
  return (
    <Container className="py-10 md:py-14 space-y-12">
      <SectionHeader
        as="h1"
        eyebrow="Design System Workbench"
        title="Component & Typography Specimens"
        subtitle="Isolated verification gallery for Wave 7 primitives, 16:9 uncropped media frames, and the 5-step type scale (>= 12px)."
        tone="flame"
      />

      {/* 1. Typography Scale */}
      <section className="space-y-4">
        <SectionHeader eyebrow="01 · Type Scale" title="5-Step Typography Rhythm" tone="amber" />
        <SurfaceCard className="space-y-5">
          <div className="space-y-1">
            <Pill variant="flame">Display · 36–64px Space Grotesk</Pill>
            <div className="font-display text-4xl sm:text-5xl xl:text-[64px] leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Agentic AI. Production Systems.
            </div>
          </div>
          <div className="space-y-1 pt-4 border-t border-[var(--grid)]">
            <Pill variant="amber">Section H2 · 24–36px Space Grotesk</Pill>
            <h2 className="font-display text-2xl sm:text-3xl xl:text-[36px] leading-[1.12] text-[var(--ink)]">
              Clear outcomes first, deep technical proof underneath.
            </h2>
          </div>
          <div className="space-y-1 pt-4 border-t border-[var(--grid)]">
            <Pill variant="teal">Card H3 · 18–24px Space Grotesk</Pill>
            <h3 className="font-display text-lg sm:text-xl xl:text-2xl leading-[1.2] text-[var(--ink)]">
              Automated web testing that repairs itself when UI changes.
            </h3>
          </div>
          <div className="space-y-1 pt-4 border-t border-[var(--grid)]">
            <Pill>Body · 15–16px Inter · max-w-[60ch]</Pill>
            <p className="text-[15px] sm:text-base text-[var(--muted)] leading-[1.6] max-w-[60ch]">
              Consistent spacing and a strict 12px minimum for labels keep every page easy to scan
              across laptops, wide monitors, and phones.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--grid)]">
            <Pill>Default Pill (12px)</Pill>
            <Pill variant="flame">Flame Pill (12px)</Pill>
            <Pill variant="teal">Teal Pill (12px)</Pill>
            <Pill variant="amber">Amber Pill (12px)</Pill>
            <AvailabilityBadge />
          </div>
        </SurfaceCard>
      </section>

      {/* 2. Uncropped 16:9 MediaFrame */}
      <section className="space-y-4">
        <SectionHeader
          eyebrow="02 · MediaFrame (16:9)"
          title="Uncropped Live Video Stage"
          subtitle="object-contain inside aspect-video on #140f0d guarantees 1280×720 demos never clip."
          tone="teal"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SurfaceCard padded={false} className="overflow-hidden">
            <ProjectDemoMedia slug="qagent" active />
            <div className="p-5 sm:p-6 space-y-2">
              <Pill variant="flame">Live 16:9 Trailer</Pill>
              <h3 className="font-display text-xl text-[var(--ink)]">QAgent Demo Specimen</h3>
              <p className="text-[15px] text-[var(--muted)] leading-[1.6]">
                Every frame of the 1280×720 demo stays visible with zero side or edge cropping.
              </p>
            </div>
          </SurfaceCard>

          <SurfaceCard padded={false} className="overflow-hidden">
            <MediaFrame>
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-2">
                <Pill variant="amber">aspect-video · #140f0d</Pill>
                <span className="font-display text-2xl text-[var(--ink)]">16:9 Safe Zone</span>
                <span className="font-mono-tech text-xs text-[var(--muted)]">
                  Reserved for diagrams, posters &amp; looping trailers
                </span>
              </div>
            </MediaFrame>
            <div className="p-5 sm:p-6 space-y-2">
              <Pill variant="teal">SurfaceCard</Pill>
              <h3 className="font-display text-xl text-[var(--ink)]">Canonical Frame Ratio</h3>
              <p className="text-[15px] text-[var(--muted)] leading-[1.6]">
                Pairs cleanly with tight p-5/p-6 card padding and zero dead vertical space.
              </p>
            </div>
          </SurfaceCard>
        </div>
      </section>

      {/* 3. Home Primitives */}
      <section className="space-y-4">
        <SectionHeader eyebrow="03 · Core Specimens" title="Pillars, Metrics & Pipeline" tone="flame" />
        <SurfaceCard className="bg-[var(--bg)]">
          <MetricStrip />
        </SurfaceCard>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-5 border border-[var(--grid)] bg-[var(--surface)]">
            <DeliveryPillarsCard />
          </div>
          <div className="xl:col-span-7">
            <QAgentPipelineCard />
          </div>
        </div>
      </section>

      {/* 4. Interactive Project Infographic */}
      <section className="space-y-4">
        <SectionHeader
          eyebrow="04 · Infographic Component"
          title="Theme-Aware System Infographic"
          subtitle="Interactive Before → After + animated SVG flow + direct SVG/PNG exports."
          tone="teal"
        />
        <ProjectInfographic slug="qagent" />
      </section>
    </Container>
  );
}
