/* eslint-disable @next/next/no-img-element */
"use client";

import type { BloomSlotId } from "@/data/portfolio";
import { findDecorativeAsset } from "@/data/vibes";
import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";

interface BloomAccentProps {
  slot: BloomSlotId;
  assetIdOverride?: string;
  className?: string;
  priority?: boolean;
}

const SLOT_DEFAULT_POS: Record<BloomSlotId, string> = {
  hero: "w-24 sm:w-32 md:w-36 lg:w-40 -top-4 -right-1 sm:-top-7 sm:-right-3 md:-top-8 md:-right-5",
  work: "w-20 sm:w-28 md:w-32 -top-3 -right-1 sm:-top-5 sm:-right-3",
  about: "w-20 sm:w-28 md:w-32 -top-3 -right-1 sm:-top-5 sm:-right-4",
  footer: "w-20 sm:w-24 md:w-28 top-2 right-1 md:right-2",
};

/**
 * Renders the user-selected transparent decorative cutout (either a Palash flower
 * or a coastal UI accent element) over a warm two-layer radial ambient glow.
 * Never placed behind the portrait; pointer-events-none and safe on mobile.
 */
export function BloomAccent({
  slot,
  assetIdOverride,
  className,
  priority = false,
}: BloomAccentProps) {
  const { slots, elementsMode, auraLevel } = useSite();
  if (elementsMode === "minimal") return null;

  const assetId = assetIdOverride ?? slots[slot];
  const asset = findDecorativeAsset(assetId);
  if (!asset) return null;

  const posClasses = className ?? SLOT_DEFAULT_POS[slot];
  const isWash = asset.id === "tide-mist-wash";
  const isPalash = asset.id.startsWith("palash-");

  return (
    <div
      aria-hidden="true"
      data-palash-flower={isPalash ? "true" : undefined}
      className={`pointer-events-none select-none absolute z-20 ${posClasses}`}
    >
      {auraLevel !== "off" && !isWash && (
        <div
          data-palash-glow="true"
          className={`bloom-breathe absolute inset-0 -m-4 sm:-m-6 rounded-full transition-opacity duration-300 ${
            auraLevel === "rich"
              ? "blur-2xl sm:blur-3xl opacity-100 scale-125"
              : "blur-xl sm:blur-2xl opacity-95 scale-110"
          }`}
          style={{
            background:
              "radial-gradient(circle at 52% 48%, var(--palash-glow-core, var(--aura-glow)) 0%, var(--palash-glow-halo, var(--aura-secondary)) 46%, transparent 74%)",
          }}
        />
      )}
      <img
        src={assetPath(asset.src)}
        alt=""
        width={asset.width}
        height={asset.height}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        decoding="async"
        className={`petal-cutout relative z-10 w-full h-auto object-contain transition-transform duration-300 ${
          isWash ? "opacity-55 scale-125" : ""
        }`}
      />
    </div>
  );
}
