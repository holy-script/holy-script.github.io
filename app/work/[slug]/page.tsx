import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolio";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { CaseStudyStoryFlow } from "@/components/work/CaseStudyStoryFlow";
import { JuicyMeter } from "@/components/interactive/JuicyMeter";
import { ProjectDemoMedia } from "@/components/work/ProjectDemoMedia";
import { ProjectInfographic } from "@/components/work/ProjectInfographic";
import { DEMO_MEDIA } from "@/data/demo-media";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ReaderLensToggle } from "@/components/ui/ReaderLensToggle";
import { CaseStudyLensText } from "@/components/work/CaseStudyLensText";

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
    title: `${study.title} | Case Study`,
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
      <header className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8 space-y-5">
        <BloomAccent slot="work" assetIdOverride="palash-twilight-bloom" className="w-24 sm:w-28 md:w-36 -top-3 right-1 sm:-top-4 sm:right-2" />
        <div className="space-y-4 pr-24 sm:pr-32">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--glass-border)]">
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
              {study.category} · {study.tag}
            </span>
            <span className="font-mono-tech text-[10px] tracking-wide px-2 py-0.5 rounded-[var(--pill-radius)] border border-[var(--glass-border)] bg-[var(--inset)] text-[var(--teal)]">
              {study.badge}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SplitHeadline as="h1" className="font-display text-4xl sm:text-5xl text-[var(--ink)] w-fit max-w-full">
              {study.title}
            </SplitHeadline>
            <ReaderLensToggle className="self-start sm:self-end" />
          </div>
        </div>
        <p className="text-base sm:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
          <CaseStudyLensText
            overview={study.overviewSummary ?? study.summary}
            technical={study.technicalSummary ?? study.architectureSummary}
          />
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
              return (
                <MagneticButton key={link.href} strength={3}>
                  {isExternal ? (
                    <a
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
                      href={link.href}
                      className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2 min-h-[38px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  )}
                </MagneticButton>
              );
            })}
          </div>
        </div>
      </header>

      {/* Optional Rendered Demo Trailer (Core Work studies) */}
      {DEMO_MEDIA[study.slug] && (
        <section aria-label={`${study.title} demo trailer`} className="border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] overflow-hidden">
          <ProjectDemoMedia slug={study.slug} tall />
        </section>
      )}

      {/* Theme-Aware Interactive Project Infographic (Core Work studies) */}
      <ProjectInfographic slug={study.slug} />

      {/* Executive Readout Bar */}
      <section
        aria-label="Executive readout"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md divide-y sm:divide-y-0 sm:divide-x divide-[var(--glass-border)]"
      >
        <div className="p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            Context / Client
          </div>
          <div className="text-sm font-medium text-[var(--ink)] mt-1 leading-snug">
            {study.contextClient}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            My Role
          </div>
          <div className="text-sm font-medium text-[var(--ink)] mt-1 leading-snug">
            {study.myRole}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
            Core Constraint
          </div>
          <div className="text-sm font-medium text-[var(--ink)] mt-1 leading-snug">
            {study.coreConstraint}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--teal)]">
            Verified Outcome
          </div>
          <div className="text-sm font-medium text-[var(--ink)] mt-1 leading-snug">
            <CaseStudyLensText
              overview={study.overviewOutcome ?? study.verifiedOutcome}
              technical={study.technicalOutcome ?? study.verifiedOutcome}
            />
          </div>
        </div>
      </section>

      {/* Scroll-Linked Case-Study Story & Sticky Interactive Architecture Diagram */}
      <CaseStudyStoryFlow
        title={study.title}
        problem={study.problem}
        architectureSummary={study.architectureSummary}
        impactSummary={study.impactSummary}
        tradeoffs={study.tradeoffs}
        nodes={study.nodes}
        edges={study.edges}
      />

      {/* Game-Juice KPI Telemetry */}
      <section aria-labelledby="case-kpi-heading" className="space-y-3">
        <h2
          id="case-kpi-heading"
          className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[var(--flame)]"
        >
          TELEMETRY &amp; VERIFIED BENCHMARKS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md divide-y md:divide-y-0 md:divide-x divide-[var(--glass-border)]">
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

      {/* Next / Prev Navigation */}
      <nav
        aria-label="Case study pagination"
        className="grid grid-cols-1 sm:grid-cols-2 border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md divide-y sm:divide-y-0 sm:divide-x divide-[var(--glass-border)]"
      >
        <Link
          href={`/work/${prev.slug}`}
          className="hover:bg-[var(--elevated)]/60 p-5 flex items-center justify-between gap-3 transition-colors"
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
          className="hover:bg-[var(--elevated)]/60 p-5 flex items-center justify-between gap-3 transition-colors sm:text-right"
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
