import type { Metadata } from "next";
import { LabEmbedCard } from "@/components/lab/LabEmbedCard";
import { JevFsmExplorer } from "@/components/lab/JevFsmExplorer";
import { StaggerReveal } from "@/components/motion/StaggerReveal";

export const metadata: Metadata = {
  title: "Lab — Live Builds & Playable Prototypes | Palash Johri",
  description:
    "100% authentic live builds, games, and prototypes by Palash Johri: TypeScript 2.5D Raycaster, Fabric Meta-OS Cockpit, Jev vs Human FSM boss AI, OpenFOCI, Git Koi, and SpriteStack Bullet Hell.",
};

export default function LabPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
          03 // HOLY SCRIPT LIVE LAB &amp; PLAYABLE PROTOTYPES
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
          Playable Builds &amp; Prototypes
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2 leading-relaxed">
          Only real games, engines, and live deployments I built myself. Live sandboxes use
          click-to-launch embedding so mobile and desktop never hold idle iframes in memory.
        </p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <StaggerReveal index={0}>
          <LabEmbedCard
            code="LAB-01"
            subtitle="2.5D SOFTWARE RAYCASTER"
            badge="EMBEDDABLE · PLAYABLE"
            title="Raycast — Vertical 2.5D Sprite Lab"
            description="From-scratch TypeScript 2.5D vertical software raycaster with a 384×240 Canvas 2D framebuffer, 18m jetpack flight, 1,216-frame Blender + ControlNet sprite atlas, 4 levels (incl. 64×64 Rooftop District & SLAGWORKS foundry), plasma combat, and procedural music director."
            previewSrc="/assets/lab/raycast-gameplay.webp"
            previewAlt="Gameplay screenshot from Palash Johri's TypeScript 2.5D vertical raycaster showing a guardian sprite and plasma projector viewmodel"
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

        <StaggerReveal index={1}>
          <LabEmbedCard
            code="LAB-02"
            subtitle="CYBERNETIC META-OS COCKPIT"
            badge="EMBEDDABLE · LIVE"
            title="The Fabric — 4F Meta-OS Cockpit"
            description="Live cockpit interface for The Fabric cybernetic OS uniting FOCI respiration telemetry, 13-tool MCP server status, Barnes-Hut knowledge graph over 3,843+ nodes, and Dynamic Island HUD synchronization."
            previewSrc="/assets/lab/openfoci-cockpit.webp"
            previewAlt="Real Mind Orb Cockpit interface screenshot from OpenFOCI"
            embedUrl="https://fabric-one-sage.vercel.app"
            liveUrl="https://fabric-one-sage.vercel.app"
            repoUrl="https://github.com/holy-script/fabric"
            repoLabel="holy-script/fabric"
            specs={[
              { label: "MCP Surface", value: "13 Tools" },
              { label: "Test Suite", value: "419+ Passing" },
              { label: "Vault Graph", value: "3,843+ Nodes" },
            ]}
          />
        </StaggerReveal>
      </div>

      {/* Authentic Jev FSM State-Gate Simulator grounded in jev-fsm-demo/game/boss/defs.ts */}
      <StaggerReveal index={2}>
        <JevFsmExplorer />
      </StaggerReveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StaggerReveal index={3}>
          <LabEmbedCard
            code="LAB-04"
            subtitle="BLE HARDWARE REVERSE-ENG"
            badge="PYPI v0.1.1"
            title="OpenFOCI Mind Orb Cockpit"
            description="Right-to-repair BLE driver reviving orphaned Tinylogics FOCI wearables via WeChat AirSync (0xFEE7) and MD5 WriteKey derivation, streaming 10 Hz respiration DSP into a Mind Orb cockpit and MQTT."
            previewSrc="/assets/lab/openfoci-cockpit.webp"
            previewAlt="OpenFOCI Mind Orb Cockpit displaying real-time respiration telemetry"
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

        <StaggerReveal index={4}>
          <LabEmbedCard
            code="LAB-05"
            subtitle="RUST GENERATIVE ART"
            badge="CLICK-TO-ANIMATE"
            title="Git Koi"
            description="Autonomous swimming koi generated from real GitHub commit history in Rust. Resting card loads a 9 KB static poster; tap Play to load the live animated koi loop."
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

        <StaggerReveal index={5}>
          <LabEmbedCard
            code="LAB-06"
            subtitle="2.5D SPRITE-STACKING POC"
            badge="PROTOTYPE"
            title="SpriteStack Bullet Hell"
            description="2.5D sprite-stacking bullet-hell proof of concept exploring layered slice rendering, camera pitch sweeps, and dense projectile readability."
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
