"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { DEMO_MEDIA } from "@/data/demo-media";
import { assetPath } from "@/lib/assets";
import type { CaseStudy } from "@/data/portfolio";
import { WorkCardVisual } from "@/components/work/WorkCardVisual";

interface ProjectDemoMediaProps {
  slug: CaseStudy["slug"];
  tall?: boolean;
}

export function ProjectDemoMedia({ slug, tall = false }: ProjectDemoMediaProps) {
  const entry = DEMO_MEDIA[slug];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);

  if (!entry) {
    return (
      <div className={tall ? "[&>div]:h-56 sm:[&>div]:h-64" : ""}>
        <WorkCardVisual slug={slug} />
      </div>
    );
  }

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => undefined);
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      className={`relative w-full border-b border-[var(--grid)] bg-[var(--bg)] overflow-hidden ${
        tall ? "h-56 sm:h-64" : "h-36"
      }`}
    >
      <video
        ref={videoRef}
        src={assetPath(entry.videoSrc)}
        poster={entry.posterSrc ? assetPath(entry.posterSrc) : undefined}
        playsInline
        muted
        loop
        autoPlay
        preload="metadata"
        className="w-full h-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause demo video" : "Play demo video"}
        className="absolute bottom-2.5 right-2.5 p-2 min-w-[32px] min-h-[32px] border border-[var(--border-strong)] bg-[rgba(20,15,13,0.82)] text-[#f8f2ec] flex items-center justify-center"
      >
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}
