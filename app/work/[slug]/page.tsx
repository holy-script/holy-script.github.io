import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/interactive/ArchitectureDiagram";
import { JuicyMeter } from "@/components/interactive/JuicyMeter";
import { ProjectDemoMedia } from "@/components/work/ProjectDemoMedia";
import { DEMO_MEDIA } from "@/data/demo-media";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((cs) => cs.slug === slug);
  if (!study) return { title: "Case Study Not Found | Palash Johri" };
  return {
    title: `${study.title} — Case Study | Palash Johri`,
    description: study.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = CASE_STUDIES.findIndex((cs) => cs.slug === slug);
  if (idx === -1) notFound();

  const study = CASE_STUDIES[idx];
  const prev = CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/work"
          className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-3 py-1.5 min-h-[36px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] hover:text-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>All Systems</span>
        </Link>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--teal)]">
          {study.code} · {study.timeframe}
        </span>
      </div>

      {/* Masthead */}
      <header className="border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--grid)]">
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            {study.category} · {study.tag}
          </span>
          <span className="font-mono-tech text-[10px] tracking-wide px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
            {study.badge}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)]">{study.title}</h1>
        <p className="text-base sm:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
          {study.summary}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {study.links.map((link) => {
              const isExternal = link.href.startsWith("http");
              return isExternal ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2 min-h-[38px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2 min-h-[38px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Optional Rendered Demo Trailer (Core Work studies) */}
      {DEMO_MEDIA[study.slug] && (
        <section aria-label={`${study.title} demo trailer`} className="border border-[var(--grid)] bg-[var(--surface)] overflow-hidden">
          <ProjectDemoMedia slug={study.slug} tall />
        </section>
      )}

      {/* Executive Readout Bar */}
      <section
        aria-label="Executive readout"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]"
      >
        <div className="bg-[var(--inset)] p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            Context / Client
          </div>
          <div className="text-sm font-medium text-[var(--ink)] mt-1 leading-snug">
            {study.contextClient}
          </div>
        </div>
        <div className="bg-[var(--inset)] p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            My Role
          </div>
          <div className="text-sm font-medium text-[var(--ink)] mt-1 leading-snug">
            {study.myRole}
          </div>
        </div>
        <div className="bg-[var(--inset)] p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            Core Constraint
          </div>
          <div className="text-sm font-medium text-[var(--ink)] mt-1 leading-snug">
            {study.coreConstraint}
          </div>
        </div>
        <div className="bg-[var(--inset)] p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--teal)]">
            Verified Outcome
          </div>
          <div className="text-sm font-medium text-[var(--ink)] mt-1 leading-snug">
            {study.verifiedOutcome}
          </div>
        </div>
      </section>

      {/* Problem -> Architecture -> Impact */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
        <div className="bg-[var(--surface)] p-5 sm:p-6">
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--amber)]">
            01 · Problem
          </span>
          <p className="text-sm text-[var(--muted)] mt-2.5 leading-relaxed">{study.problem}</p>
        </div>
        <div className="bg-[var(--surface)] p-5 sm:p-6">
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            02 · Architecture
          </span>
          <p className="text-sm text-[var(--muted)] mt-2.5 leading-relaxed">
            {study.architectureSummary}
          </p>
        </div>
        <div className="bg-[var(--surface)] p-5 sm:p-6">
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--teal)]">
            03 · Verified Impact
          </span>
          <p className="text-sm text-[var(--muted)] mt-2.5 leading-relaxed">
            {study.impactSummary}
          </p>
        </div>
      </section>

      {/* Interactive SVG Architecture Flow Diagram */}
      <ArchitectureDiagram nodes={study.nodes} edges={study.edges} title={study.title} />

      {/* Game-Juice KPI Telemetry */}
      <section aria-labelledby="case-kpi-heading" className="space-y-3">
        <h2
          id="case-kpi-heading"
          className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[var(--flame)]"
        >
          TELEMETRY &amp; VERIFIED BENCHMARKS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
          {study.kpis.map((kpi) => (
            <JuicyMeter
              key={kpi.id}
              label={kpi.label}
              valueText={kpi.valueText}
              percent={kpi.percent}
              detail={kpi.detail}
            />
          ))}
        </div>
      </section>

      {/* Engineering Tradeoffs */}
      <section aria-labelledby="case-tradeoffs-heading" className="border border-[var(--grid)] bg-[var(--surface)] p-6 space-y-4">
        <h2
          id="case-tradeoffs-heading"
          className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[var(--amber)]"
        >
          ENGINEERING TRADEOFFS &amp; DECISIONS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {study.tradeoffs.map((t) => (
            <div key={t.decision} className="border border-[var(--grid)] bg-[var(--inset)] p-4">
              <h3 className="font-display text-lg text-[var(--ink)]">{t.decision}</h3>
              <p className="text-sm text-[var(--muted)] mt-1.5 leading-relaxed">{t.rationale}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next / Prev Navigation */}
      <nav
        aria-label="Case study pagination"
        className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]"
      >
        <Link
          href={`/work/${prev.slug}`}
          className="bg-[var(--surface)] hover:bg-[var(--elevated)] p-5 flex items-center justify-between gap-3 transition-colors"
        >
          <div>
            <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)] block">
              ← Previous System
            </span>
            <span className="font-display text-xl text-[var(--ink)]">{prev.title}</span>
          </div>
          <ArrowLeft className="w-4 h-4 text-[var(--flame)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </Link>

        <Link
          href={`/work/${next.slug}`}
          className="bg-[var(--surface)] hover:bg-[var(--elevated)] p-5 flex items-center justify-between gap-3 transition-colors sm:text-right"
        >
          <ArrowRight className="w-4 h-4 text-[var(--flame)] shrink-0 sm:order-2" strokeWidth={1.75} aria-hidden="true" />
          <div className="sm:order-1 sm:ml-auto">
            <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)] block">
              Next System →
            </span>
            <span className="font-display text-xl text-[var(--ink)]">{next.title}</span>
          </div>
        </Link>
      </nav>
    </div>
  );
}
