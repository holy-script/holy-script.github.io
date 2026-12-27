import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { LabEmbedCard } from "@/components/lab/LabEmbedCard";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "Creative",
  description:
    "Games, software rendering, open-source BLE hardware tooling, and Rust prototypes by Palash Johri.",
};

export default function CreativePage() {
  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <header className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <BloomAccent slot="work" assetIdOverride="palash-02" />
        <div className="pr-16 sm:pr-24">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--amber)]">
            Creative Studio
          </span>
          <SplitHeadline as="h1" className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
            Games, Renderers &amp; Hardware
          </SplitHeadline>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2">
            Side-quest experiments built outside enterprise work. Click-to-launch keeps mobile fast.
          </p>
        </div>

        <Link
          href="/lab"
          className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-2.5 min-h-[40px] border border-[var(--border-strong)] bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--ink)] inline-flex items-center gap-1.5 shrink-0 sm:mr-20"
        >
          <span>AI &amp; Engineering Lab</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </header>

      <StaggerReveal index={0}>
        <LabEmbedCard
          code="SIDE-01"
          subtitle="2.5D Software Raycaster"
          badge="Embeddable · Playable"
          title="Raycast — Vertical 2.5D Sprite Lab"
          description="TypeScript 2.5D raycaster: 384×240 framebuffer, jetpack flight & 1,216-frame sprite atlas."
          previewSrc="/assets/lab/raycast-gameplay.webp"
          previewAlt="Gameplay screenshot from Palash Johri's TypeScript 2.5D vertical raycaster"
          embedUrl="https://raycast-rosy.vercel.app"
          liveUrl="https://raycast-rosy.vercel.app"
          repoUrl="https://github.com/holy-script/raycast"
          repoLabel="holy-script/raycast"
          specs={[
            { label: "Framebuffer", value: "384×240 DDA" },
            { label: "Sprite Atlas", value: "1,216 frames" },
            { label: "Levels", value: "4 (up to 64×64)" },
          ]}
          controls={[
            { key: "WASD", action: "Move" },
            { key: "Space", action: "Jetpack" },
            { key: "Click / F", action: "Plasma Bolt" },
            { key: "E", action: "Interact" },
            { key: "Shift", action: "Sprint" },
            { key: "M / Tab", action: "Minimap" },
          ]}
        />
      </StaggerReveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StaggerReveal index={1}>
          <LabEmbedCard
            code="SIDE-02"
            subtitle="BLE Reverse-Engineering"
            badge="PyPI v0.1.1"
            title="OpenFOCI"
            description="Right-to-repair BLE driver reviving Tinylogics FOCI wearables with 10 Hz respiration DSP."
            previewSrc="/assets/lab/openfoci-cockpit.webp"
            previewAlt="OpenFOCI cockpit displaying real-time respiration telemetry"
            liveUrl="https://pypi.org/project/openfoci/"
            repoUrl="https://github.com/holy-script/OpenFOCI"
            repoLabel="holy-script/OpenFOCI"
            specs={[
              { label: "GATT Profile", value: "0xFEE7" },
              { label: "DSP Rate", value: "10 Hz" },
              { label: "Release", value: "PyPI v0.1.1" },
            ]}
          />
        </StaggerReveal>

        <StaggerReveal index={2}>
          <LabEmbedCard
            code="SIDE-03"
            subtitle="Rust Generative Art"
            badge="Click-to-Animate"
            title="Git Koi"
            description="Autonomous swimming koi generated from commit history in Rust. Tap Play to animate."
            previewSrc="/assets/lab/git-koi.webp"
            animatedSrc="/assets/lab/git-koi.gif"
            previewAlt="Git Koi rendered autonomously from commit history in Rust"
            repoUrl="https://github.com/holy-script/git-koi"
            repoLabel="holy-script/git-koi"
            specs={[
              { label: "Engine", value: "Rust" },
              { label: "Input", value: "Commit Graph" },
              { label: "Poster", value: "9 KB WebP" },
            ]}
          />
        </StaggerReveal>

        <StaggerReveal index={3}>
          <LabEmbedCard
            code="SIDE-04"
            subtitle="2.5D Sprite-Stacking POC"
            badge="Prototype"
            title="SpriteStack Bullet Hell"
            description="Layered 2.5D slice rendering and camera pitch sweeps prototype."
            previewSrc="/assets/lab/spritestack.webp"
            previewAlt="Gameplay screenshot from SpriteStack Bullet Hell 2.5D prototype"
            repoUrl="https://github.com/holy-script/spritestack-bullethell"
            repoLabel="spritestack-bullethell"
            specs={[
              { label: "Technique", value: "Sprite Stack" },
              { label: "Perspective", value: "2.5D Pitch" },
              { label: "Status", value: "POC Archive" },
            ]}
          />
        </StaggerReveal>
      </div>
    </div>
  );
}
