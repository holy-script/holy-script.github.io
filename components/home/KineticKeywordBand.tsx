"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE = [
  "AGENTIC AI",
  "LANGGRAPH",
  "AWS BEDROCK",
  "MCP TOOLS",
  "NEXT.JS",
  "FASTAPI",
];

const ROW_TWO = [
  "CLIENT DELIVERY",
  "PLAYWRIGHT",
  "TYPESCRIPT",
  "POSTGRESQL",
  "SYSTEM DESIGN",
  "SHIPPED SAAS",
];

const REPEAT_ONE = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
const REPEAT_TWO = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

export function KineticKeywordBand() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rowOneRef = useRef<HTMLDivElement | null>(null);
  const rowTwoRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!wrapRef.current || !rowOneRef.current || !rowTwoRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          rowOneRef.current,
          { xPercent: -2 },
          {
            xPercent: -16,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          rowTwoRef.current,
          { xPercent: -16 },
          {
            xPercent: -2,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div
      ref={wrapRef}
      data-kinetic-band="true"
      aria-hidden="true"
      className="w-full border-y border-[var(--grid)] bg-[var(--bg)] py-5 space-y-2 overflow-hidden select-none"
    >
      {/* Row 1: drifts left */}
      <div
        ref={rowOneRef}
        className="flex items-center gap-7 whitespace-nowrap w-max will-change-transform"
      >
        {REPEAT_ONE.map((word, idx) => (
          <span
            key={`r1-${word}-${idx}`}
            className="inline-flex items-center gap-7 font-display font-bold text-2xl sm:text-3xl xl:text-4xl uppercase tracking-[-0.02em]"
          >
            <span className={idx % 2 === 0 ? "text-[var(--ink)]/22" : "kinetic-stroke"}>
              {word}
            </span>
            <span className="w-2 h-2 bg-[var(--flame)]/60 inline-block rotate-45" />
          </span>
        ))}
      </div>

      {/* Row 2: drifts right */}
      <div
        ref={rowTwoRef}
        className="flex items-center gap-7 whitespace-nowrap w-max will-change-transform"
      >
        {REPEAT_TWO.map((word, idx) => (
          <span
            key={`r2-${word}-${idx}`}
            className="inline-flex items-center gap-7 font-display font-bold text-2xl sm:text-3xl xl:text-4xl uppercase tracking-[-0.02em]"
          >
            <span className={idx % 2 === 1 ? "text-[var(--ink)]/20" : "kinetic-stroke"}>
              {word}
            </span>
            <span className="w-2 h-2 bg-[var(--amber)]/55 inline-block rotate-45" />
          </span>
        ))}
      </div>
    </div>
  );
}
