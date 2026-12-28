"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import { ProjectDemoMedia } from "@/components/work/ProjectDemoMedia";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useSite } from "@/components/providers/SiteProviders";

gsap.registerPlugin(ScrollTrigger);

interface CoreWorkSpotlightProps {
  systems: CaseStudy[];
}

export function CoreWorkSpotlight({ systems }: CoreWorkSpotlightProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const stageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const prevIdxRef = useRef(0);
  const activeIdxRef = useRef(0);
  const hasMountedRef = useRef(false);
  const { scrollTo } = useSmoothScroll();
  const { readerLens } = useSite();
  const shouldReduce = useReducedMotion();

  const safeIndex = Math.min(Math.max(activeIndex, 0), Math.max(systems.length - 1, 0));
  const activeSystem = systems[safeIndex] ?? systems[0];

  // Initial state & ScrollTrigger pin (pure state-driven, zero scrubbed clipPath mid-wipes)
  useGSAP(
    () => {
      if (!pinRef.current || systems.length <= 1) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const stages = stageRefs.current.filter(Boolean) as HTMLDivElement[];
        const count = systems.length;

        stages.forEach((el, idx) => {
          const isInitial = idx === activeIdxRef.current;
          gsap.set(el, {
            clipPath: "none",
            opacity: isInitial ? 1 : 0,
            y: isInitial ? 0 : idx < activeIdxRef.current ? -14 : 14,
            scale: isInitial ? 1 : 0.985,
            zIndex: isInitial ? 10 : 1,
            pointerEvents: isInitial ? "auto" : "none",
          });
        });

        if (progressFillRef.current) {
          gsap.set(progressFillRef.current, {
            scaleY: count > 1 ? activeIdxRef.current / (count - 1) : 1,
            transformOrigin: "top center",
          });
        }

        const st = ScrollTrigger.create({
          trigger: pinRef.current,
          start: "center center+=32",
          end: () => `+=${Math.round(window.innerHeight * 0.68 * (count - 1))}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressFillRef.current) {
              gsap.set(progressFillRef.current, { scaleY: self.progress });
            }
            const nextIdx = Math.min(
              count - 1,
              Math.max(0, Math.floor(self.progress * count * 0.9999))
            );
            if (nextIdx !== activeIdxRef.current) {
              activeIdxRef.current = nextIdx;
              setActiveIndex(nextIdx);
            }
          },
        });

        scrollTriggerRef.current = st;

        return () => {
          st.kill();
          scrollTriggerRef.current = null;
        };
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: reduce)", () => {
        const stages = stageRefs.current.filter(Boolean) as HTMLDivElement[];
        stages.forEach((el, idx) => {
          const isCurrent = idx === activeIdxRef.current;
          gsap.set(el, {
            clipPath: "none",
            opacity: isCurrent ? 1 : 0,
            y: 0,
            scale: 1,
            zIndex: isCurrent ? 10 : 1,
            pointerEvents: isCurrent ? "auto" : "none",
          });
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [systems.length] }
  );

  // Discrete one-shot GSAP state transition whenever activeIndex changes (scroll OR click)
  useEffect(() => {
    const stages = stageRefs.current.filter(Boolean) as HTMLDivElement[];
    if (stages.length === 0) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      prevIdxRef.current = safeIndex;
      activeIdxRef.current = safeIndex;
      return;
    }

    const direction = safeIndex >= prevIdxRef.current ? 1 : -1;
    prevIdxRef.current = safeIndex;
    activeIdxRef.current = safeIndex;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    stages.forEach((el, idx) => {
      if (prefersReduced) {
        gsap.set(el, {
          clipPath: "none",
          opacity: idx === safeIndex ? 1 : 0,
          y: 0,
          scale: 1,
          zIndex: idx === safeIndex ? 10 : 1,
          pointerEvents: idx === safeIndex ? "auto" : "none",
        });
        return;
      }

      if (idx === safeIndex) {
        gsap.fromTo(
          el,
          {
            clipPath: "none",
            opacity: 0,
            y: direction * 18,
            scale: 1.015,
            zIndex: 10,
            pointerEvents: "auto",
          },
          {
            clipPath: "none",
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.36,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      } else {
        gsap.to(el, {
          clipPath: "none",
          opacity: 0,
          y: idx < safeIndex ? -14 : 14,
          scale: 0.985,
          zIndex: 1,
          pointerEvents: "none",
          duration: 0.28,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });
  }, [safeIndex]);

  const handleSelectChapter = useCallback(
    (index: number) => {
      const count = systems.length;
      const clamped = Math.min(Math.max(index, 0), count - 1);
      const st = scrollTriggerRef.current;

      activeIdxRef.current = clamped;
      setActiveIndex(clamped);

      if (st && count > 1) {
        const targetProgress =
          clamped === 0 ? 0 : clamped === count - 1 ? 1 : (clamped + 0.5) / count;
        const targetScroll = st.start + (st.end - st.start) * targetProgress;
        scrollTo(targetScroll, { duration: 0.65 });
      }
    },
    [scrollTo, systems.length]
  );

  if (!activeSystem) return null;

  const progressRatio = systems.length > 1 ? safeIndex / (systems.length - 1) : 1;

  return (
    <div
      ref={rootRef}
      data-core-spotlight="true"
      data-active-slug={activeSystem.slug}
    >
      {/* Desktop Vertically Centered Pinned Showcase (balanced top/bottom, zero cutoff, zero truncation, 16:9 uncropped video) */}
      <div
        ref={pinRef}
        data-spotlight-pin="true"
        className="hidden lg:grid lg:grid-cols-12 gap-4 xl:gap-6 items-stretch lg:h-auto lg:max-h-[calc(100svh-96px)]"
      >
        {/* Left: Pre-mounted Stacked Stages (zero remounting, pure one-shot state transitions) */}
        <div className="lg:col-span-6 xl:col-span-7 relative border border-[var(--grid)] bg-[var(--surface)] overflow-hidden min-h-0">
          {/* Invisible sizing spacer matching the active 16:9 stage so grid height is natural with zero vertical void */}
          <div aria-hidden="true" className="invisible pointer-events-none flex flex-col">
            <div className="w-full aspect-video" />
            <div className="p-5 xl:p-6 space-y-3">
              <div className="h-6 pb-2.5 border-b border-[var(--grid)]" />
              <div className="space-y-1.5">
                <div className="h-8" />
                <div className="h-12" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-14" />
                <div className="h-14" />
                <div className="h-14" />
              </div>
            </div>
            <div className="px-5 xl:px-6 py-3.5 border-t border-[var(--grid)] h-[60px]" />
          </div>

          {systems.map((sys, idx) => {
            const isActive = idx === safeIndex;
            return (
              <div
                key={sys.slug}
                ref={(el) => {
                  stageRefs.current[idx] = el;
                }}
                data-stage-slug={sys.slug}
                aria-hidden={!isActive}
                className="absolute inset-0 bg-[var(--surface)] flex flex-col overflow-hidden will-change-transform"
                style={{
                  zIndex: isActive ? 10 : 1,
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <ProjectDemoMedia slug={sys.slug} active={isActive} />

                <div className="p-5 xl:p-6 space-y-3 flex-1 min-h-0 overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--grid)]">
                    <span className="font-mono-tech text-xs font-semibold text-[var(--flame)]">
                      {sys.code}{" "}
                      <span className="text-[var(--muted)] font-normal">· {sys.category}</span>
                    </span>
                    <span className="font-mono-tech text-xs tracking-wide px-2.5 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                      {sys.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl xl:text-2xl leading-[1.2] text-[var(--ink)]">
                      {sys.title}
                    </h3>
                    <p className="text-[15px] text-[var(--muted)] leading-[1.55]">
                      {readerLens === "technical"
                        ? (sys.technicalSummary ?? sys.architectureSummary)
                        : (sys.overviewSummary ?? sys.summary)}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-0.5">
                    {sys.kpis.slice(0, 3).map((kpi) => (
                      <div
                        key={kpi.id}
                        className="border border-[var(--grid)] bg-[var(--inset)] px-2.5 py-2"
                      >
                        <div className="font-mono-tech text-xs text-[var(--muted)] leading-tight">
                          {kpi.label}
                        </div>
                        <div className="font-mono-tech text-xs font-bold text-[var(--teal)] mt-0.5 leading-tight">
                          {kpi.valueText}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Natural Bottom Stack + CTA Bar */}
                <div className="shrink-0 px-5 xl:px-6 py-3 border-t border-[var(--grid)] flex flex-wrap items-center justify-between gap-2.5 bg-[var(--surface)]">
                  <div className="flex flex-wrap gap-1.5">
                    {sys.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-xs px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/work/${sys.slug}`}
                    tabIndex={isActive ? undefined : -1}
                    className="group tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2 min-h-[38px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] hover:shadow-[0_0_24px_-6px_var(--aura-glow)] inline-flex items-center gap-1.5 shrink-0"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Progress Rail + Clickable Chapter Tabs & Breathable Zero-Truncation Rows */}
        <div className="lg:col-span-6 xl:col-span-5 flex gap-3.5 min-h-0 min-w-0">
          {/* Vertical Scrubbed Progress Rail (01 / 04) */}
          <div className="hidden xl:flex flex-col items-center justify-between py-1 shrink-0 w-8">
            <span className="font-mono-tech text-xs font-bold text-[var(--flame)]">
              {String(safeIndex + 1).padStart(2, "0")}
            </span>
            <div className="relative flex-1 w-[2px] my-3 bg-[var(--grid)] overflow-hidden">
              <div
                ref={progressFillRef}
                className="w-full h-full bg-gradient-to-b from-[var(--flame)] via-[var(--amber)] to-[var(--teal)] origin-top"
                style={{ transform: `scaleY(${progressRatio})` }}
              />
            </div>
            <span className="font-mono-tech text-xs text-[var(--muted)]">
              {String(systems.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-2.5 min-h-0">
            {/* Numbered Chapter Tabs with Sliding Spring Pill */}
            <div
              className="shrink-0 w-full min-w-0 grid grid-cols-4 gap-1 border border-[var(--grid)] bg-[var(--surface)] p-1"
              role="tablist"
              aria-label="Core work chapters"
            >
              {systems.map((sys, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={sys.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectChapter(idx)}
                    className={`relative font-mono-tech text-xs py-1.5 min-h-[34px] border border-transparent transition-colors ${
                      active
                        ? "text-[var(--flame)] font-bold"
                        : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--inset)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={shouldReduce ? undefined : "spotlight-chapter-pill"}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-[var(--elevated)] border border-[var(--flame)]"
                      />
                    )}
                    <span className="relative z-10">{String(idx + 1).padStart(2, "0")}</span>
                  </button>
                );
              })}
            </div>

            {/* Breathable Chapter Rows (Click-only, hover never hijacks, zero truncation) */}
            <div className="flex-1 min-h-0 min-w-0 flex flex-col gap-2.5">
              {systems.map((sys, idx) => {
                const active = idx === safeIndex;
                return (
                  <div
                    key={sys.slug}
                    data-spotlight-slug={sys.slug}
                    aria-current={active ? "step" : undefined}
                    onClick={() => handleSelectChapter(idx)}
                    className={`cursor-pointer border p-4 xl:p-4.5 min-w-0 flex-1 flex flex-col justify-between gap-2 transition-colors duration-200 ${
                      active
                        ? "border-[var(--flame)] bg-[var(--elevated)]"
                        : "border-[var(--grid)] bg-[var(--surface)] hover:bg-[var(--inset)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectChapter(idx);
                      }}
                      className="text-left space-y-1 min-w-0 w-full"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
                        <span className="font-mono-tech text-xs font-bold text-[var(--flame)]">
                          {sys.code} · {sys.category}
                        </span>
                        <span className="font-mono-tech text-xs text-[var(--muted)] shrink-0">
                          {sys.timeframe}
                        </span>
                      </div>
                      <h3 className="font-display text-lg xl:text-xl leading-[1.2] text-[var(--ink)]">
                        {sys.title}
                      </h3>
                      <p className="text-[14px] text-[var(--muted)] leading-[1.45]">
                        {readerLens === "technical"
                          ? (sys.technicalTagline ?? sys.tagline)
                          : (sys.overviewTagline ?? sys.tagline)}
                      </p>
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--grid)] min-w-0">
                      <span className="font-mono-tech text-xs text-[var(--teal)]">
                        {sys.verifiedOutcome}
                      </span>
                      <Link
                        href={`/work/${sys.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="group font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink)] hover:text-[var(--flame)] inline-flex items-center gap-1 shrink-0"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Cards (zero GSAP pinning / zero ScrollTrigger overhead) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:hidden">
        {systems.map((sys) => (
          <div
            key={sys.slug}
            className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md flex flex-col justify-between"
          >
            <div>
              <ProjectDemoMedia slug={sys.slug} />
              <div className="p-5 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--grid)]">
                  <span className="font-mono-tech text-xs font-semibold text-[var(--flame)]">
                    {sys.code} · {sys.category}
                  </span>
                  <span className="font-mono-tech text-xs px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                    {sys.badge}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-[var(--ink)]">{sys.title}</h3>
                <p className="text-[15px] text-[var(--muted)] leading-[1.55]">
                  {readerLens === "technical"
                    ? (sys.technicalTagline ?? sys.tagline)
                    : (sys.overviewTagline ?? sys.tagline)}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-[var(--grid)] flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {sys.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-xs px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/work/${sys.slug}`}
                className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-3 py-1.5 min-h-[36px] border border-[var(--border-strong)] bg-[var(--inset)] text-[var(--ink)] inline-flex items-center gap-1 shrink-0"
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
