/* eslint-disable @next/next/no-img-element */
"use client";

import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";

/**
 * Fixed backgroundless watercolor wash layer rendered behind frosted glass
 * cards so `backdrop-blur-md` softens over genuine organic texture in both
 * Sea Mist (light) and Twilight Cove (dark) modes.
 */
export function AmbientTextureLayer() {
  const { vibe } = useSite();
  const isLight = vibe === "sea-mist";

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none select-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Primary top-left organic wash */}
      <img
        src={assetPath(
          isLight
            ? "/assets/coastal/salt-linen-wash.webp"
            : "/assets/coastal/twilight-indigo-wash.webp"
        )}
        alt=""
        loading="lazy"
        decoding="async"
        className={`absolute -top-24 -left-24 w-[62vw] max-w-[780px] min-w-[300px] h-auto object-contain transition-opacity duration-500 ${
          isLight
            ? "opacity-[0.26] mix-blend-multiply"
            : "opacity-[0.24] mix-blend-screen"
        }`}
      />

      {/* Secondary bottom-right tide-mist wash */}
      <img
        src={assetPath("/assets/coastal/tide-mist-wash.webp")}
        alt=""
        loading="lazy"
        decoding="async"
        className={`absolute -bottom-28 -right-24 w-[58vw] max-w-[720px] min-w-[280px] h-auto object-contain transition-opacity duration-500 ${
          isLight
            ? "opacity-[0.22] mix-blend-multiply"
            : "opacity-[0.20] mix-blend-screen"
        }`}
      />
    </div>
  );
}
