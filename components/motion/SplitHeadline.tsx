"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface SplitHeadlineProps {
  as?: "h1" | "h2" | "h3";
  className?: string;
  children: ReactNode;
  scrollTriggered?: boolean;
  delay?: number;
}

export function SplitHeadline({
  as = "h2",
  className = "",
  children,
  scrollTriggered = false,
  delay = 0,
}: SplitHeadlineProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, {
          type: "lines,words",
          mask: "lines",
          linesClass: "split-line",
        });

        const targets = split.words.length > 0 ? split.words : split.lines;

        gsap.fromTo(
          targets,
          { yPercent: 108, opacity: 0.001 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.055,
            ease: "power3.out",
            delay,
            scrollTrigger: scrollTriggered
              ? {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                }
              : undefined,
          }
        );

        return () => {
          split.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [scrollTriggered, delay] }
  );

  const Tag = as;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
