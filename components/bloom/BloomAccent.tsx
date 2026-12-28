/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import type { BloomSlotId } from "@/data/portfolio";
import {
  COASTAL_CYCLE_POOL,
  PALASH_CYCLE_POOL,
  VIBES,
  findDecorativeAsset,
} from "@/data/vibes";
import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";

interface BloomAccentProps {
  slot: BloomSlotId;
  assetIdOverride?: string;
  cyclePool?: "palash" | "coastal";
  cycleOffset?: number;
  className?: string;
  priority?: boolean;
}

const SLOT_DEFAULT_POS: Record<BloomSlotId, string> = {
  hero: "w-24 sm:w-32 md:w-36 lg:w-40 -top-4 -right-1 sm:-top-7 sm:-right-3 md:-top-8 md:-right-5",
  work: "w-24 sm:w-28 md:w-36 -top-3 -right-1 sm:-top-5 sm:-right-3",
  about: "w-24 sm:w-28 md:w-36 -top-3 -right-1 sm:-top-5 sm:-right-4",
  footer: "w-24 sm:w-28 md:w-32 top-2 right-1 md:right-2",
};

const VISIT_SEED_KEY = "hs-bloom-visit-seed";
let sessionVisitSeed: number | null = null;

function getVisitSeed(): number {
  if (typeof window === "undefined") return 0;
  if (sessionVisitSeed !== null) return sessionVisitSeed;
  try {
    const prev = Number(window.sessionStorage.getItem(VISIT_SEED_KEY) || "0");
    const next = Number.isFinite(prev) ? prev + 1 : 1;
    window.sessionStorage.setItem(VISIT_SEED_KEY, String(next));
    sessionVisitSeed = next;
    return next;
  } catch {
    sessionVisitSeed = 0;
    return 0;
  }
}

/**
 * Renders the page's assigned curated decorative cutout (Palash flower or
 * coastal accent) over a refined radial ambient glow. Keeps SSR initial render
 * 100% deterministic and gently cycles across pool variants per visit/vibe
 * (skipping rotation when `?no-intro=1` is present).
 */
export function BloomAccent({
  slot,
  assetIdOverride,
  cyclePool,
  cycleOffset = 0,
  className,
  priority = false,
}: BloomAccentProps) {
  const { vibe } = useSite();
  const baseAssetId = assetIdOverride ?? VIBES[vibe].defaultSlots[slot];
  const resolvedPoolType: "palash" | "coastal" =
    cyclePool ?? (baseAssetId.startsWith("palash-") ? "palash" : "coastal");
  const pool =
    resolvedPoolType === "palash" ? PALASH_CYCLE_POOL : COASTAL_CYCLE_POOL;

  const [cycledId, setCycledId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("no-intro") === "1") {
        setCycledId(null);
        return;
      }
      const validPool = pool.filter((id) => Boolean(findDecorativeAsset(id)));
      if (validPool.length < 2) {
        setCycledId(null);
        return;
      }
      const baseIndex = Math.max(0, validPool.indexOf(baseAssetId));
      const vibeShift = vibe === "sea-mist" ? 1 : 0;
      const seed = getVisitSeed();
      const idx = (baseIndex + seed + vibeShift + cycleOffset) % validPool.length;
      setCycledId(validPool[idx]);
    } catch {
      setCycledId(null);
    }
  }, [baseAssetId, pool, vibe, cycleOffset]);

  const assetId = cycledId ?? baseAssetId;
  const asset = findDecorativeAsset(assetId) ?? findDecorativeAsset(baseAssetId);
  if (!asset) return null;

  const posClasses = className ?? SLOT_DEFAULT_POS[slot];
  const isPalash = asset.id.startsWith("palash-");
  const isLight = vibe === "sea-mist";

  return (
    <div
      aria-hidden="true"
      data-palash-flower={isPalash ? "true" : undefined}
      className={`pointer-events-none select-none absolute z-20 ${posClasses}`}
    >
      <div
        data-palash-glow="true"
        className={`bloom-breathe absolute inset-0 -m-3 sm:-m-4 rounded-full blur-lg sm:blur-xl scale-105 transition-opacity duration-300 ${
          isLight ? "opacity-55" : "opacity-75"
        }`}
        style={{
          background:
            "radial-gradient(circle at 52% 48%, var(--palash-glow-core, var(--aura-glow)) 0%, var(--palash-glow-halo, var(--aura-secondary)) 44%, transparent 72%)",
        }}
      />
      <img
        src={assetPath(asset.src)}
        alt=""
        width={asset.width}
        height={asset.height}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        decoding="async"
        className="petal-cutout relative z-10 w-full h-auto object-contain transition-transform duration-300"
      />
    </div>
  );
}
