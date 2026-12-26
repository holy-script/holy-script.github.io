/* eslint-disable @next/next/no-img-element */
"use client";

import { FLOWERS, type BloomSlotId } from "@/data/portfolio";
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
  footer: "hidden sm:block w-24 md:w-32 -top-8 -right-2 md:-right-5",
};

/**
 * Renders the user-selected transparent Palash flower cutout for a given page slot
 * over a soft, layered radial Botanical Aura glow. Never placed behind the portrait.
 */
export function BloomAccent({ slot, className, priority = false }: BloomAccentProps) {
  const { slots, auraLevel } = useSite();
  const flowerId = slots[slot];
  if (flowerId === null) return null;

  const flower = FLOWERS.find((f) => f.id === flowerId) ?? FLOWERS[0];
  const posClasses = className ?? SLOT_DEFAULT_POS[slot];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute z-20 ${posClasses}`}
    >
      {auraLevel !== "off" && (
        <div
          className={`absolute inset-0 -m-5 rounded-full transition-opacity duration-300 ${
            auraLevel === "rich" ? "blur-3xl opacity-100 scale-125" : "blur-2xl opacity-80 scale-105"
          }`}
          style={{
            background:
              "radial-gradient(circle at 55% 45%, var(--aura-glow) 0%, var(--aura-secondary) 48%, transparent 74%)",
          }}
        />
      )}
      <img
        src={assetPath(flower.src)}
        alt=""
        width={flower.width}
        height={flower.height}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        decoding="async"
        className="petal-cutout relative z-10 w-full h-auto object-contain transition-transform duration-300"
      />
    </div>
  );
}
