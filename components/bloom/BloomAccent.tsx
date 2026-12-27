/* eslint-disable @next/next/no-img-element */
"use client";

import type { BloomSlotId } from "@/data/portfolio";
import { findDecorativeAsset } from "@/data/vibes";
import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";

interface BloomAccentProps {
  slot: BloomSlotId;
  className?: string;
  priority?: boolean;
}

const SLOT_DEFAULT_POS: Record<BloomSlotId, string> = {
  hero: "w-16 sm:w-28 md:w-36 lg:w-40 -top-5 -right-1 sm:-top-8 sm:-right-4 md:-top-9 md:-right-6",
  work: "w-16 sm:w-24 md:w-32 -top-4 -right-1 sm:-top-6 sm:-right-4",
  about: "w-16 sm:w-24 md:w-32 -top-4 -right-1 sm:-top-6 sm:-right-5",
  footer: "hidden sm:block w-24 md:w-28 top-3 right-0 md:right-2",
};

/**
 * Renders the user-selected transparent decorative cutout (either a Palash flower
 * or a coastal UI accent element) over a soft, layered radial ambient glow.
 * Never placed behind the portrait; pointer-events-none and safe on mobile.
 */
export function BloomAccent({ slot, className, priority = false }: BloomAccentProps) {
  const { slots, elementsMode, auraLevel } = useSite();
  if (elementsMode === "minimal") return null;

  const assetId = slots[slot];
  const asset = findDecorativeAsset(assetId);
  if (!asset) return null;

  const posClasses = className ?? SLOT_DEFAULT_POS[slot];
  const isWash = asset.id === "tide-mist-wash";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute z-20 ${posClasses}`}
    >
      {auraLevel !== "off" && !isWash && (
        <div
          className={`absolute inset-0 -m-5 rounded-full transition-opacity duration-300 ${
            auraLevel === "rich"
              ? "blur-3xl opacity-100 scale-125"
              : "blur-2xl opacity-80 scale-105"
          }`}
          style={{
            background:
              "radial-gradient(circle at 55% 45%, var(--aura-glow) 0%, var(--aura-secondary) 48%, transparent 74%)",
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
