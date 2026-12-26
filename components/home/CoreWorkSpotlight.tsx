"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import { ProjectDemoMedia } from "@/components/work/ProjectDemoMedia";

interface CoreWorkSpotlightProps {
  systems: CaseStudy[];
}

export function CoreWorkSpotlight({ systems }: CoreWorkSpotlightProps) {
  const [activeSlug, setActiveSlug] = useState<string>(systems[0]?.slug ?? "");
  const chapterRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const activeSystem = systems.find((s) => s.slug === activeSlug) ?? systems[0];

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 1024) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topSlug = visible[0]?.target.getAttribute("data-spotlight-slug");
        if (topSlug) setActiveSlug(topSlug);
      },
      {
        rootMargin: "-28% 0px -38% 0px",
        threshold: [0.25, 0.55, 0.8],
      }
    );

    chapterRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [systems]);

  if (!activeSystem) return null;

  return (
    <div data-core-spotlight="true">
      {/* Desktop Sticky Split-Screen Scrollytelling Stage */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 lg:sticky lg:top-24 border border-[var(--grid)] bg-[var(--surface)] overflow-hidden transition-all duration-300">
          <div key={activeSystem.slug} className="transition-opacity duration-300">
            <ProjectDemoMedia slug={activeSystem.slug} tall />
            <div className="p-6 xl:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--grid)]">
                <span className="font-mono-tech text-[11px] font-semibold text-[var(--flame)]">
                  {activeSystem.code} <span className="text-[var(--muted)] font-normal">· {activeSystem.category}</span>
                </span>
                <span className="font-mono-tech text-[10px] tracking-wide px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                  {activeSystem.badge}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl text-[var(--ink)]">{activeSystem.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{activeSystem.summary}</p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {activeSystem.kpis.slice(0, 3).map((kpi) => (
                  <div key={kpi.id} className="border border-[var(--grid)] bg-[var(--inset)] p-3">
                    <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--muted)] truncate">
                      {kpi.label}
                    </div>
                    <div className="font-mono-tech text-xs font-bold text-[var(--teal)] mt-0.5">
                      {kpi.valueText}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--grid)]">
                <div className="flex flex-wrap gap-1.5">
                  {activeSystem.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/work/${activeSystem.slug}`}
                  className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-4 py-2 min-h-[38px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Scroll Chapters */}
        <div className="lg:col-span-6 space-y-4">
          {systems.map((sys) => {
            const active = sys.slug === activeSystem.slug;
            return (
              <div
                key={sys.slug}
                data-spotlight-slug={sys.slug}
                ref={(el) => {
                  if (el) chapterRefs.current.set(sys.slug, el);
                  else chapterRefs.current.delete(sys.slug);
                }}
                onMouseEnter={() => setActiveSlug(sys.slug)}
                onClick={() => setActiveSlug(sys.slug)}
                className={`cursor-pointer border p-6 xl:p-7 min-h-[220px] flex flex-col justify-between gap-4 transition-colors duration-200 ${
                  active
                    ? "border-[var(--flame)] bg-[var(--elevated)]"
                    : "border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-bold text-[var(--flame)]">
                      {sys.code} · {sys.category}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--muted)]">
                      {sys.timeframe}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[var(--ink)]">{sys.title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{sys.tagline}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--grid)]">
                  <span className="font-mono-tech text-[11px] text-[var(--teal)]">
                    {sys.verifiedOutcome}
                  </span>
                  <Link
                    href={`/work/${sys.slug}`}
                    className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)] hover:text-[var(--flame)] inline-flex items-center gap-1 shrink-0"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Cards (zero sticky scroll overhead) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[var(--grid)] border border-[var(--grid)] lg:hidden">
        {systems.map((sys) => (
          <div key={sys.slug} className="bg-[var(--surface)] flex flex-col justify-between">
            <div>
              <ProjectDemoMedia slug={sys.slug} />
              <div className="p-5 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--grid)]">
                  <span className="font-mono-tech text-[11px] font-semibold text-[var(--flame)]">
                    {sys.code} · {sys.category}
                  </span>
                  <span className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                    {sys.badge}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-[var(--ink)]">{sys.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{sys.tagline}</p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-[var(--grid)] flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {sys.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/work/${sys.slug}`}
                className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 min-h-[34px] border border-[var(--border-strong)] bg-[var(--inset)] text-[var(--ink)] inline-flex items-center gap-1 shrink-0"
              >
                <span>Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
