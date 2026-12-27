/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ENGINEERING_PRINCIPLES,
  IDENTITY,
  OFF_SCREEN_NOTES,
  TECHNICAL_NOW,
} from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "About",
  description:
    "Full-Stack & Agentic AI Engineer leading enterprise AI delivery, team mentoring, and independent agent tooling.",
};

export default function AboutPage() {
  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      {/* Header with optional outer-corner BloomAccent strictly away from portrait */}
      <header className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8">
        <BloomAccent slot="about" />
        <div className="pr-16 sm:pr-24">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
            About
          </span>
          <SplitHeadline as="h1" className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
            About Palash Johri
          </SplitHeadline>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2 leading-relaxed">
            {IDENTITY.heroSubline}
          </p>
        </div>
      </header>

      {/* Studio Portrait (STRICTLY FLOWER-FREE) + Narrative */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md divide-y lg:divide-y-0 lg:divide-x divide-[var(--glass-border)]">
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col items-center justify-center gap-4">
          {/* Clean flower-free architectural studio frame */}
          <div
            className="relative w-56 h-56 sm:w-64 sm:h-64 border border-[var(--border-strong)] bg-[var(--surface)] overflow-hidden flex items-end justify-center"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 38%, var(--elevated) 0%, var(--inset) 74%)",
            }}
          >
            <img
              src={assetPath("/assets/portrait.webp")}
              alt="Palash Johri studio portrait"
              width={632}
              height={632}
              className="relative z-10 w-full h-full object-contain object-bottom"
            />
          </div>
          <div className="w-full max-w-[256px] flex items-center justify-center font-mono-tech text-[11px] text-[var(--muted)]">
            <span>{IDENTITY.location}</span>
          </div>
        </div>

        <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--amber)]">
              Background
            </span>
            <h2 className="font-display text-3xl text-[var(--ink)]">
              Working with people, leading teams calmly &amp; building out of curiosity.
            </h2>
            <p className="text-[15px] sm:text-base text-[var(--muted)] leading-[1.65] max-w-[65ch]">
              At Chryselys, I partner directly with global pharma teams to turn messy research,
              forecasting tables, and slide decks into reliable AI dashboards on Next.js, FastAPI,
              LangGraph, and AWS Bedrock — while mentoring engineers and keeping delivery calm and
              predictable.
            </p>
            <p className="text-[15px] sm:text-base text-[var(--muted)] leading-[1.65] max-w-[65ch]">
              Outside client work, curiosity drives most of what I build: self-healing QA agents
              (QAgent), personal AI workspaces (The Fabric), multi-language SaaS (SmartURLink), and
              weekend game &amp; hardware side quests.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-4 border-t border-[var(--grid)]">
            <Link
              href="/work"
              className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[40px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
            >
              <span>Inspect Shipped Systems</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              href="/experience"
              className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-2.5 min-h-[40px] border border-[var(--border-strong)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
            >
              <span>View Timeline</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Engineering Principles 3-Card Bento */}
      <section aria-labelledby="principles-heading" className="space-y-4">
        <h2
          id="principles-heading"
          className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)]"
        >
          ENGINEERING PRINCIPLES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ENGINEERING_PRINCIPLES.map((p) => (
            <SpotlightCard key={p.code} className="border border-[var(--glass-border)] rounded-[var(--card-radius)] p-6 flex flex-col gap-3">
              <span className="font-mono-tech text-xs font-bold text-[var(--flame)]">
                {p.code}
              </span>
              <h3 className="font-display text-2xl text-[var(--ink)]">{p.title}</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{p.description}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Technical /now + Modular Off-Screen Notes */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md divide-y lg:divide-y-0 lg:divide-x divide-[var(--glass-border)]">
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--grid)]">
            <h2 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--teal)]">
              Current Focus
            </h2>
            <span className="font-mono-tech text-[10px] text-[var(--muted)]">/now</span>
          </div>
          <ul className="space-y-3.5">
            {TECHNICAL_NOW.map((item) => (
              <li key={item.key} className="border-l-2 border-[var(--flame)] pl-3">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
                  {item.key}
                </div>
                <p className="text-sm text-[var(--ink)] mt-0.5 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--amber)]">
              {OFF_SCREEN_NOTES.eyebrow}
            </span>
            <h2 className="font-display text-2xl text-[var(--ink)]">{OFF_SCREEN_NOTES.title}</h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{OFF_SCREEN_NOTES.body}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--grid)]">
            {OFF_SCREEN_NOTES.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--grid)] bg-[var(--surface)] text-[var(--ink)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
}
