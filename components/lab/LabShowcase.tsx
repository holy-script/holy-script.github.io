"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LabEmbedCard } from "@/components/lab/LabEmbedCard";
import { JevFsmExplorer } from "@/components/lab/JevFsmExplorer";
import { QAgentPipelineCard } from "@/components/lab/QAgentPipelineCard";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { useSite } from "@/components/providers/SiteProviders";

const CLIENT_AND_FULLSTACK_BUILDS = [
  {
    name: "SmartURLink",
    tag: "Production SaaS",
    detail: "5-language SaaS built end-to-end with Next.js, Supabase RLS & Stripe webhooks.",
    href: "https://smarturlink.com",
    linkLabel: "smarturlink.com",
  },
  {
    name: "Legal & CRM AI Automation",
    tag: "n8n · Gemini API",
    detail: "TCPA/TILA violation screening, CRM intake & Gemini document pipelines.",
    href: "/experience",
    linkLabel: "Experience",
  },
  {
    name: "Full-Stack Public Repos",
    tag: "Next.js · Node · Socket",
    detail: "Public full-stack builds & real-time apps on GitHub.",
    href: "https://github.com/holy-script",
    linkLabel: "@holy-script",
  },
];

export function LabShowcase() {
  const { readerLens } = useSite();
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
        <StaggerReveal index={0} className="h-full">
          <LabEmbedCard
            code="LAB-01"
            subtitle="MCP Server & Dashboard"
            badge="Embeddable · Live"
            title="The Fabric: 13-Tool MCP Hub"
            description={
              readerLens === "technical"
                ? "Bun/TypeScript event bus bridging Firestore working memory, Notion, Calendar, and Telegram into a typed 13-tool MCP server with 419+ passing tests."
                : "What this does: Brings notes, calendar, Notion, and Telegram into one workspace so AI assistants always have real context. Below is the live dashboard."
            }
            previewSrc="/assets/lab/fabric-cockpit.webp"
            previewAlt="Live screenshot of The Fabric HUD dashboard"
            embedUrl="https://fabric-one-sage.vercel.app"
            liveUrl="https://fabric-one-sage.vercel.app"
            repoUrl="https://github.com/holy-script/fabric"
            repoLabel="holy-script/fabric"
            specs={[
              { label: "MCP Surface", value: "13 Tools" },
              { label: "Test Suite", value: "419+ Passing" },
              { label: "Vault", value: "3,843+ Nodes" },
            ]}
          />
        </StaggerReveal>

        <StaggerReveal index={1} className="h-full">
          <QAgentPipelineCard />
        </StaggerReveal>
      </div>

      <StaggerReveal index={2}>
        <JevFsmExplorer />
      </StaggerReveal>

      <StaggerReveal index={3}>
        <div className="border border-[var(--grid)] bg-[var(--surface)] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--amber)]">
              Production Client SaaS &amp; Automation
            </span>
            <span className="font-mono-tech text-xs text-[var(--muted)]">Shipped Systems</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--grid)]">
            {CLIENT_AND_FULLSTACK_BUILDS.map((item) => {
              const isExternal = item.href.startsWith("http");
              return (
                <div key={item.name} className="p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="font-mono-tech text-xs text-[var(--teal)] uppercase tracking-wider">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-xl text-[var(--ink)]">{item.name}</h3>
                    <p className="text-[15px] text-[var(--muted)] leading-[1.6]">{item.detail}</p>
                  </div>
                  <a
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="font-mono-tech text-xs font-semibold text-[var(--flame)] hover:underline inline-flex items-center gap-1 self-start"
                  >
                    <span>{item.linkLabel}</span>
                    {isExternal && <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />}
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </StaggerReveal>

      {/* Subtle link to dedicated Creative Studio */}
      <div className="border border-[var(--grid)] bg-[var(--inset)] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[var(--amber)]">
            Looking for games &amp; hardware?
          </span>
          <p className="text-sm text-[var(--muted)] mt-0.5">
            Raycast, OpenFOCI, Git Koi &amp; SpriteStack live in the dedicated Creative Studio.
          </p>
        </div>
        <Link
          href="/creative"
          className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[40px] border border-[var(--border-strong)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
        >
          <span>Open Creative Studio</span>
          <ArrowRight className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
