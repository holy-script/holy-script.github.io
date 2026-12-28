"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type CaseStudy, type ProjectCategory } from "@/data/portfolio";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { WorkCardVisual } from "@/components/work/WorkCardVisual";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { useSite } from "@/components/providers/SiteProviders";
import { trackIntent } from "@/lib/analytics";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Enterprise AI",
  "Agentic AI",
  "Full-Stack SaaS",
  "Hardware & R&D",
];

function ProjectGrid({ items }: { items: CaseStudy[] }) {
  const { readerLens } = useSite();
  const shouldReduce = useReducedMotion();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {items.map((sys, idx) => {
        return (
          <StaggerReveal key={sys.slug} index={idx} className="h-full">
            <SpotlightCard
              portal
              className="group h-full flex flex-col justify-between border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden"
            >
              <div>
                <WorkCardVisual slug={sys.slug} />
                <div className="p-5 sm:p-6 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--grid)]">
                    <div className="font-mono-tech text-[11px]">
                      <span className="text-[var(--flame)] font-bold mr-2">{sys.code}</span>
                      <span className="text-[var(--muted)]">{sys.category}</span>
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-wide px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                      {sys.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">{sys.title}</h3>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={readerLens}
                        initial={shouldReduce ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduce ? undefined : { opacity: 0, y: -3 }}
                        transition={{ duration: shouldReduce ? 0 : 0.16 }}
                        className="text-sm text-[var(--muted)] mt-2 leading-relaxed line-clamp-2"
                      >
                        {readerLens === "technical"
                          ? (sys.technicalTagline ?? sys.tagline)
                          : (sys.overviewTagline ?? sys.tagline)}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex flex-col gap-4 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {sys.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[11px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--grid)]">
                  <div className="flex flex-wrap gap-2">
                    {sys.links.map((link) => {
                      const isExternal = link.href.startsWith("http");
                      return isExternal ? (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1.5 min-h-[34px] border border-[var(--grid)] bg-[var(--inset)] hover:bg-[var(--elevated)] hover:border-[var(--teal)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1.5 min-h-[34px] border border-[var(--grid)] bg-[var(--inset)] hover:bg-[var(--elevated)] hover:border-[var(--teal)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 transition-colors"
                        >
                          <span>{link.label}</span>
                        </Link>
                      );
                    })}
                  </div>

                  <Link
                    href={`/work/${sys.slug}`}
                    data-analytics-handled="true"
                    onClick={() => trackIntent("case_study_open", { slug: sys.slug, source: "work_gallery" })}
                    className="group/cta tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 min-h-[36px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] hover:shadow-[0_0_24px_-6px_var(--aura-glow)] inline-flex items-center gap-1.5"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          </StaggerReveal>
        );
      })}
    </div>
  );
}

export function WorkGallery() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const shouldReduce = useReducedMotion();

  const visible =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === filter);

  const coreItems = visible.filter((cs) => cs.track === "core");
  const sideQuestItems = visible.filter((cs) => cs.track === "sidequest");

  return (
    <div className="space-y-10">
      {/* Category Filter Strip with Sliding Spring Pill */}
      <div
        role="group"
        aria-label="Filter projects by engineering domain"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTERS.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(cat)}
              className={`relative font-mono-tech text-xs uppercase tracking-wider px-3.5 py-2 min-h-[38px] rounded-[var(--btn-radius)] overflow-hidden border transition-colors ${
                active
                  ? "border-[var(--flame)] bg-[var(--flame)] text-[var(--on-flame)] font-bold"
                  : "border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--muted)] hover:bg-[var(--elevated)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={shouldReduce ? undefined : "work-filter-pill"}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  aria-hidden="true"
                  className="absolute inset-0 bg-[var(--flame)]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Filtered Grids with Smooth Transition */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filter}
          initial={shouldReduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: shouldReduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10"
        >
          {/* Section 1: Core Work */}
          {coreItems.length > 0 && (
            <section aria-labelledby="core-work-heading" className="space-y-4">
              <div className="pb-3 border-b border-[var(--grid)] flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 id="core-work-heading" className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                    Core Work
                  </h2>
                  <p className="text-sm text-[var(--muted)] mt-0.5">
                    Client delivery, agentic AI systems, and full-stack software.
                  </p>
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--teal)]">
                  {coreItems.length} {coreItems.length === 1 ? "system" : "systems"}
                </span>
              </div>
              <ProjectGrid items={coreItems} />
            </section>
          )}

          {/* Section 2: Side Quests & Hardware R&D */}
          {sideQuestItems.length > 0 && (
            <section aria-labelledby="side-quests-heading" className="space-y-4">
              <div className="pb-3 border-b border-[var(--grid)] flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 id="side-quests-heading" className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                    Side Quests &amp; Hardware R&amp;D
                  </h2>
                  <p className="text-sm text-[var(--muted)] mt-0.5">
                    Independent open-source reverse-engineering and mobile biofeedback builds.
                  </p>
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                  {sideQuestItems.length} {sideQuestItems.length === 1 ? "project" : "projects"}
                </span>
              </div>
              <ProjectGrid items={sideQuestItems} />
            </section>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
