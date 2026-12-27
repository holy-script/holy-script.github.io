import type { ReactNode } from "react";

interface MediaFrameProps {
  children: ReactNode;
  className?: string;
  aspect?: "video" | "square";
}

/**
 * Canonical 16:9 media frame using object-contain on #140f0d so
 * 1280×720 demo videos and diagrams are never cropped at any viewport width.
 */
export function MediaFrame({
  children,
  className = "",
  aspect = "video",
}: MediaFrameProps) {
  const aspectClass = aspect === "square" ? "aspect-square" : "aspect-video";
  return (
    <div
      data-media-frame={aspect === "video" ? "16:9" : "1:1"}
      className={`relative w-full ${aspectClass} bg-[#140f0d] overflow-hidden border-b border-[var(--grid)] ${className}`}
    >
      {children}
    </div>
  );
}
