"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface CountUpMetricProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUpMetric({
  value,
  prefix = "",
  suffix = "",
  duration = 1.05,
  className = "",
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const proxy = { n: 0 };
        setDisplay(0);
        const tween = gsap.to(proxy, {
          n: value,
          duration,
          ease: "power2.out",
          snap: { n: 1 },
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
          onUpdate: () => {
            setDisplay(Math.round(proxy.n));
          },
        });
        return () => tween.kill();
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [value, duration] }
  );

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
