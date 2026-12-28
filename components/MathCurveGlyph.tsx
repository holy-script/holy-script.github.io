"use client";

import { useMemo } from "react";

interface MathCurveGlyphProps {
  size?: number;
  className?: string;
}

/**
 * Parametric Lissajous / Rose mathematical curve glyph (Paidax01 math-curve-loaders inspired).
 * Respects reduced motion via `.math-curve-rotator` CSS class.
 */
export function MathCurveGlyph({ size = 18, className = "" }: MathCurveGlyphProps) {
  const { primaryPath, accentPath } = useMemo(() => {
    const steps = 72;
    const cx = 16;
    const cy = 16;
    const rOuter = 11.5;
    const rInner = 7.5;

    const lissajousPts: string[] = [];
    const rosePts: string[] = [];

    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      // 3:2 Lissajous knot
      const lx = cx + rOuter * Math.sin(3 * t + Math.PI / 4);
      const ly = cy + rOuter * Math.sin(2 * t);
      lissajousPts.push(`${i === 0 ? "M" : "L"}${lx.toFixed(2)},${ly.toFixed(2)}`);

      // 4-petal rose curve r = cos(2t)
      const rad = rInner * Math.cos(2 * t);
      const rx = cx + rad * Math.cos(t);
      const ry = cy + rad * Math.sin(t);
      rosePts.push(`${i === 0 ? "M" : "L"}${rx.toFixed(2)},${ry.toFixed(2)}`);
    }

    return {
      primaryPath: `${lissajousPts.join(" ")} Z`,
      accentPath: `${rosePts.join(" ")} Z`,
    };
  }, []);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle
        cx="16"
        cy="16"
        r="14"
        stroke="var(--border-strong)"
        strokeWidth="1.1"
        strokeDasharray="2 2"
      />
      <g className="math-curve-rotator">
        <path
          d={primaryPath}
          stroke="var(--teal)"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.92"
        />
        <path
          d={accentPath}
          stroke="var(--flame)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <circle cx="16" cy="16" r="1.8" fill="var(--flame)" />
    </svg>
  );
}
