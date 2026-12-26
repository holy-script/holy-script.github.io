"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LabEmbedCard } from "@/components/lab/LabEmbedCard";
import { JevFsmExplorer } from "@/components/lab/JevFsmExplorer";
import { QAgentPipelineCard } from "@/components/lab/QAgentPipelineCard";
import { StaggerReveal } from "@/components/motion/StaggerReveal";

type LabTrack = "All" | "AI & Engineering" | "Games & Creative";

const TRACK_FILTERS: LabTrack[] = ["All", "AI & Engineering", "Games & Creative"];

const CLIENT_AND_FULLSTACK_BUILDS = [
  {
    name: "SmartURLink",
    tag: "Production SaaS",
    detail: "Commercial 5-language link-management SaaS built end-to-end with Next.js, Supabase RLS, and Stripe webhooks.",
    href: "https://smarturlink.com",
    linkLabel: "smarturlink.com",
  },
  {
    name: "Legal & CRM AI Automation",
    tag: "n8n · Gemini API",
    detail: "Automated TCPA/TILA violation screening, CRM intake triggers, and structured Gemini document workflows for Jennings Consulting.",
    href: "/experience",
    linkLabel: "Experience",
  },
  {
    name: "Full-Stack Public Repos",
    tag: "Next.js · Node · Socket",
    detail: "Additional public full-stack builds and assignments including real-time chat and media apps on GitHub.",
    href: "https://github.com/holy-script",
    linkLabel: "@holy-script",
  },
];

export function LabShowcase() {
  const [track, setTrack] = useState<LabTrack>("All");

  const showAi = track === "All" || track === "AI & Engineering";
  const showCreative = track === "All" || track === "Games & Creative";

  return (
    <div className="space-y-10">
      {/* Track Filter Tabs */}
      <div
        role="group"
        aria-label="Filter lab builds by track"
        className="flex flex-wrap items-center gap-2"
      >
        {TRACK_FILTERS.map((t) => {
          const active = track === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={active}
              onClick={() => setTrack(t)}
              className={`tactile-btn font-mono-tech text-xs uppercase tracking-wider px-3.5 py-2 min-h-[38px] border transition-colors ${
                active
                  ? "border-[var(--flame)] bg-[var(--flame)] text-[var(--on-flame)] font-bold"
                  : "border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]"
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* TRACK 1: AI, Agents & Engineering Systems */}
      {showAi && (
        <section aria-labelledby="track-ai-heading" className="space-y-6">
          <div className="pb-3 border-b border-[var(--grid)] flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 id="track-ai-heading" className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                AI, Agents &amp; Engineering Systems
              </h2>
              <p className="text-sm text-[var(--muted)] mt-0.5">
                Live MCP dashboard, QAgent execution pipeline, real-time decision routing, and shipped client builds.
              </p>
            </div>
            <span className="font-mono-tech text-[11px] text-[var(--teal)]">Track 01</span>
          </div>

          <StaggerReveal index={0}>
            <LabEmbedCard
              code="LAB-01"
              subtitle="MCP Server & Live Dashboard"
              badge="Embeddable · Live"
              title="The Fabric — 13-Tool MCP Server & Workflow Hub"
              description="Live management dashboard for The Fabric unifying Firestore working memory, Notion, Calendar, Telegram, and a 3,843+ node knowledge base with 13 typed MCP tools and 419+ passing tests."
              previewSrc="/assets/lab/fabric-cockpit.webp"
              previewAlt="Live screenshot of The Fabric HUD dashboard"
              embedUrl="https://fabric-one-sage.vercel.app"
              liveUrl="https://fabric-one-sage.vercel.app"
              repoUrl="https://github.com/holy-script/fabric"
              repoLabel="holy-script/fabric"
              specs={[
                { label: "MCP Surface", value: "13 Tools" },
                { label: "Test Suite", value: "419+ Passing" },
                { label: "Knowledge Base", value: "3,843+ Nodes" },
              ]}
            />
          </StaggerReveal>

          <StaggerReveal index={1}>
            <QAgentPipelineCard />
          </StaggerReveal>

          <StaggerReveal index={2}>
            <JevFsmExplorer />
          </StaggerReveal>

          {/* Compact Production Client SaaS & Automation Builds Card */}
          <StaggerReveal index={3}>
            <div className="border border-[var(--grid)] bg-[var(--surface)] overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--amber)]">
                  Production Client SaaS &amp; Automation Builds
                </span>
                <span className="font-mono-tech text-[10px] text-[var(--muted)]">
                  Shipped Systems
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--grid)]">
                {CLIENT_AND_FULLSTACK_BUILDS.map((item) => {
                  const isExternal = item.href.startsWith("http");
                  return (
                    <div key={item.name} className="p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        <span className="font-mono-tech text-[10px] text-[var(--teal)] uppercase tracking-wider">
                          {item.tag}
                        </span>
                        <h3 className="font-display text-xl text-[var(--ink)]">{item.name}</h3>
                        <p className="text-sm text-[var(--muted)] leading-relaxed">{item.detail}</p>
                      </div>
                      <a
                        href={item.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="font-mono-tech text-[11px] font-semibold text-[var(--flame)] hover:underline inline-flex items-center gap-1 self-start"
                      >
                        <span>{item.linkLabel}</span>
                        {isExternal && <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />}
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          </StaggerReveal>
        </section>
      )}

      {/* TRACK 2: Games & Creative Side Quests */}
      {showCreative && (
        <section aria-labelledby="track-creative-heading" className="space-y-6">
          <div className="pb-3 border-b border-[var(--grid)] flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 id="track-creative-heading" className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                Games &amp; Creative Side Quests
              </h2>
              <p className="text-sm text-[var(--muted)] mt-0.5">
                Software rendering, open-source hardware tooling, and Rust/2.5D prototypes.
              </p>
            </div>
            <span className="font-mono-tech text-[11px] text-[var(--muted)]">Track 02</span>
          </div>

          <StaggerReveal index={0}>
            <LabEmbedCard
              code="SIDE-01"
              subtitle="2.5D Software Raycaster"
              badge="Embeddable · Playable"
              title="Raycast — Vertical 2.5D Sprite Lab"
              description="From-scratch TypeScript 2.5D vertical software raycaster with a 384×240 Canvas 2D framebuffer, 18m jetpack flight, 1,216-frame Blender + ControlNet sprite atlas, 4 levels, plasma combat, and procedural music director."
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
                description="Right-to-repair BLE driver reviving orphaned Tinylogics FOCI wearables via WeChat AirSync (0xFEE7) and MD5 WriteKey derivation, streaming 10 Hz respiration DSP locally."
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
                description="Autonomous swimming koi generated from real GitHub commit history in Rust. Resting card loads a 9 KB static poster; tap Play to animate."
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
        </section>
      )}
    </div>
  );
}
