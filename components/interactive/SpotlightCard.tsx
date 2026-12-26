"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  portal?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  portal = false,
}: SpotlightCardProps) {
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;
    const isMouse = e.pointerType === "mouse";

    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);

      if (portal && isMouse && rect.width > 0 && rect.height > 0) {
        const nx = (x / rect.width - 0.5) * 2;
        const ny = (y / rect.height - 0.5) * 2;
        el.style.setProperty("--rx", `${(-ny * 4).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(nx * 4).toFixed(2)}deg`);
      }
    });
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (portal) {
      e.currentTarget.style.setProperty("--rx", "0deg");
      e.currentTarget.style.setProperty("--ry", "0deg");
    }
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-card ${portal ? "portal-card" : ""} ${className}`}
    >
      {portal ? <div className="portal-depth relative z-10 h-full flex flex-col justify-between gap-5">{children}</div> : children}
    </div>
  );
}
