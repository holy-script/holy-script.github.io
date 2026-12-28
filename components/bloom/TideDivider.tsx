/* eslint-disable @next/next/no-img-element */
"use client";

import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";

interface TideDividerProps {
  className?: string;
  variant?: "caustic" | "driftwood";
}

/**
 * Subtle organic ocean water-caustic or driftwood divider placed gracefully
 * between major sections to break up rectangular grids without clutter.
 */
export function TideDivider({
  className = "",
  variant = "caustic",
}: TideDividerProps) {
  const { vibe } = useSite();
  const isLight = vibe === "sea-mist";
  const isDriftwood = variant === "driftwood";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden flex items-center justify-center py-3 ${className}`}
    >
      <div className="relative w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-center">
        <div className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-10 h-px bg-gradient-to-r from-transparent via-[var(--ocean)]/25 to-transparent" />
        {isDriftwood ? (
          <img
            src={assetPath("/assets/coastal/driftwood-arc.webp")}
            alt=""
            width={960}
            height={300}
            loading="lazy"
            decoding="async"
            className={`petal-cutout relative z-10 w-44 sm:w-56 md:w-64 h-auto object-contain ${
              isLight ? "opacity-75" : "opacity-65"
            }`}
          />
        ) : (
          <img
            src={assetPath("/assets/coastal/caustic-ribbon.webp")}
            alt=""
            width={960}
            height={540}
            loading="lazy"
            decoding="async"
            className={`w-full max-w-4xl h-14 sm:h-16 object-cover [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)] ${
              isLight ? "opacity-40 mix-blend-multiply" : "opacity-30 mix-blend-screen"
            }`}
          />
        )}
      </div>
    </div>
  );
}
