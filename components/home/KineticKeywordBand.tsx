"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const KEYWORDS = [
  "AGENTIC AI",
  "LANGGRAPH",
  "AWS BEDROCK",
  "MCP",
  "NEXT.JS",
  "FASTAPI",
  "CLIENT DELIVERY",
];

const REPEATED = [...KEYWORDS, ...KEYWORDS, ...KEYWORDS];

export function KineticKeywordBand() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!wrapRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          trackRef.current,
          { xPercent: -2 },
          {
            xPercent: -18,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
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
      aria-hidden="true"
      className="w-full border-y border-[var(--grid)] bg-[var(--bg)] py-3 overflow-hidden select-none"
    >
      <div
        ref={trackRef}
        className="flex items-center gap-6 whitespace-nowrap w-max will-change-transform"
      >
        {REPEATED.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-flex items-center gap-6 font-display text-xs sm:text-sm tracking-[0.22em] uppercase text-[var(--muted)]/55"
          >
            <span>{word}</span>
            <span className="w-1 h-1 bg-[var(--flame)]/50 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}
