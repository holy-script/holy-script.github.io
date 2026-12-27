import type { ReactNode } from "react";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";

interface SurfaceCardProps {
  children: ReactNode;
  spotlight?: boolean;
  padded?: boolean;
  className?: string;
}

export function SurfaceCard({
  children,
  spotlight = false,
  padded = true,
  className = "",
}: SurfaceCardProps) {
  const padClass = padded ? "p-5 sm:p-6" : "";
  if (spotlight) {
    return (
      <SpotlightCard
        className={`border border-[var(--grid)] bg-[var(--surface)] ${padClass} ${className}`}
      >
        {children}
      </SpotlightCard>
    );
  }

  return (
    <div
      className={`surface-card border border-[var(--grid)] bg-[var(--surface)] ${padClass} ${className}`}
    >
      {children}
    </div>
  );
}
