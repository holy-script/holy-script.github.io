"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import { ProjectDemoMedia } from "@/components/work/ProjectDemoMedia";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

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
  const activeIdxRef = useRef(0);
  const { scrollTo } = useSmoothScroll();

  const safeIndex = Math.min(Math.max(activeIndex, 0), Math.max(systems.length - 1, 0));
  const activeSystem = systems[safeIndex] ?? systems[0];

  useGSAP(
    () => {
      if (!pinRef.current || systems.length <= 1) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const stages = stageRefs.current.filter(Boolean) as HTMLDivElement[];
        const count = systems.length;

        // Layer 0 starts fully revealed; subsequent layers start clipped from bottom
        stages.forEach((el, idx) => {
          if (idx === 0) {
            gsap.set(el, {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              opacity: 1,
              zIndex: 1,
              pointerEvents: "auto",
            });
          } else {
            gsap.set(el, {
              clipPath: "inset(100% 0% 0% 0%)",
              scale: 1.04,
              opacity: 0.45,
              zIndex: idx + 1,
              pointerEvents: "none",
            });
          }
        });

        if (progressFillRef.current) {
          gsap.set(progressFillRef.current, { scaleY: 0, transformOrigin: "top center" });
        }

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top+=84",
            end: () => `+=${Math.round(window.innerHeight * 0.78 * (count - 1))}`,
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                count - 1,
                Math.max(0, Math.round(self.progress * (count - 1)))
              );
              if (nextIdx !== activeIdxRef.current) {
                activeIdxRef.current = nextIdx;
                setActiveIndex(nextIdx);
                stages.forEach((el, idx) => {
                  el.style.pointerEvents = idx === nextIdx ? "auto" : "none";
                });
              }
            },
          },
        });

        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        if (progressFillRef.current) {
          tl.to(progressFillRef.current, { scaleY: 1, duration: count - 1 }, 0);
        }

        for (let i = 1; i < count; i++) {
          const prev = stages[i - 1];
          const curr = stages[i];
          const startPos = i - 1;

          tl.to(
            prev,
            {
              scale: 0.97,
              opacity: 0.35,
              duration: 1,
            },
            startPos
          );
          tl.to(
            curr,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              opacity: 1,
              duration: 1,
            },
            startPos
          );
        }

        return () => {
          scrollTriggerRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [systems.length] }
  );

  const handleSelectChapter = useCallback(
    (index: number) => {
      const clamped = Math.min(Math.max(index, 0), systems.length - 1);
      const st = scrollTriggerRef.current;

      if (st && systems.length > 1) {
        const targetScroll = st.start + (st.end - st.start) * (clamped / (systems.length - 1));
        scrollTo(targetScroll, { duration: 0.72 });
      } else {
        activeIdxRef.current = clamped;
        setActiveIndex(clamped);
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
      {/* Desktop GSAP ScrollTrigger Pinned & Scrubbed Showcase */}
      <div
        ref={pinRef}
        className="hidden lg:grid lg:grid-cols-12 gap-5 xl:gap-6 items-stretch"
      >
        {/* Left: Pre-mounted Stacked Stages (zero remounting / zero video flash) */}
        <div className="lg:col-span-6 xl:col-span-7 relative border border-[var(--grid)] bg-[var(--surface)] overflow-hidden min-h-[600px] xl:min-h-[620px]">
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
                className="absolute inset-0 bg-[var(--surface)] flex flex-col justify-between will-change-transform"
                style={{
                  zIndex: idx + 1,
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <div>
                  <ProjectDemoMedia slug={sys.slug} tall active={isActive} />
                  <div className="p-5 xl:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--grid)]">
                      <span className="font-mono-tech text-[11px] font-semibold text-[var(--flame)]">
                        {sys.code}{" "}
                        <span className="text-[var(--muted)] font-normal">· {sys.category}</span>
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-wide px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                        {sys.badge}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-2xl xl:text-3xl text-[var(--ink)]">
                        {sys.title}
                      </h3>
                      <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                        {sys.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {sys.kpis.slice(0, 3).map((kpi) => (
                        <div
                          key={kpi.id}
                          className="border border-[var(--grid)] bg-[var(--inset)] p-2.5"
                        >
                          <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--muted)] truncate">
                            {kpi.label}
                          </div>
                          <div className="font-mono-tech text-xs font-bold text-[var(--teal)] mt-0.5">
                            {kpi.valueText}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 xl:px-6 pb-5 pt-3 border-t border-[var(--grid)] flex flex-wrap items-center justify-between gap-3 bg-[var(--surface)]">
                  <div className="flex flex-wrap gap-1.5">
                    {sys.stack.slice(0, 5).map((tech) => (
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
                    className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-4 py-2 min-h-[38px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5 shrink-0"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Progress Rail + Clickable Chapter Tabs & Rows (NO onMouseEnter hijacking) */}
        <div className="lg:col-span-6 xl:col-span-5 flex gap-4">
          {/* Vertical Scrubbed Progress Rail (01 / 04) */}
          <div className="hidden xl:flex flex-col items-center justify-between py-2 shrink-0 w-10">
            <span className="font-mono-tech text-[10px] font-bold text-[var(--flame)]">
              {String(safeIndex + 1).padStart(2, "0")}
            </span>
            <div className="relative flex-1 w-[2px] my-3 bg-[var(--grid)] overflow-hidden">
              <div
                ref={progressFillRef}
                className="w-full h-full bg-gradient-to-b from-[var(--flame)] via-[var(--amber)] to-[var(--teal)] origin-top"
                style={{ transform: `scaleY(${progressRatio})` }}
              />
            </div>
            <span className="font-mono-tech text-[10px] text-[var(--muted)]">
              {String(systems.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex-1 flex flex-col gap-3">
            {/* Numbered Chapter Tabs */}
            <div
              className="grid grid-cols-4 gap-1 border border-[var(--grid)] bg-[var(--surface)] p-1"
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
                    className={`font-mono-tech text-[11px] py-1.5 min-h-[32px] border transition-colors ${
                      active
                        ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--flame)] font-bold"
                        : "border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--inset)]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                );
              })}
            </div>

            {/* Chapter Rows (Click-only — hover NEVER hijacks!) */}
            <div className="flex-1 flex flex-col justify-between gap-2.5">
              {systems.map((sys, idx) => {
                const active = idx === safeIndex;
                return (
                  <div
                    key={sys.slug}
                    data-spotlight-slug={sys.slug}
                    role="button"
                    tabIndex={0}
                    aria-current={active ? "step" : undefined}
                    onClick={() => handleSelectChapter(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectChapter(idx);
                      }
                    }}
                    className={`cursor-pointer border px-5 py-4 flex-1 flex flex-col justify-between gap-2 transition-colors duration-200 ${
                      active
                        ? "border-[var(--flame)] bg-[var(--elevated)]"
                        : "border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] font-bold text-[var(--flame)]">
                          {sys.code} · {sys.category}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[var(--muted)]">
                          {sys.timeframe}
                        </span>
                      </div>
                      <h3 className="font-display text-xl text-[var(--ink)]">{sys.title}</h3>
                      <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2">
                        {sys.tagline}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--grid)]">
                      <span className="font-mono-tech text-[11px] text-[var(--teal)] truncate max-w-[75%]">
                        {sys.verifiedOutcome}
                      </span>
                      <Link
                        href={`/work/${sys.slug}`}
                        onClick={(e) => e.stopPropagation()}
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
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Cards (zero GSAP pinning / zero ScrollTrigger overhead) */}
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
