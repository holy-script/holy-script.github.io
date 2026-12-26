export interface DemoMediaEntry {
  videoSrc: string;
  posterSrc: string;
}

/**
 * Rendered demo trailers under public/assets/demos/.
 * Entries without a video fall back cleanly to WorkCardVisual.
 */
export const DEMO_MEDIA: Partial<Record<string, DemoMediaEntry>> = {
  "enterprise-pharma-ai": {
    videoSrc: "/assets/demos/enterprise-pharma-ai.mp4",
    posterSrc: "/assets/demos/enterprise-pharma-ai.webp",
  },
  qagent: {
    videoSrc: "/assets/demos/qagent.mp4",
    posterSrc: "/assets/demos/qagent.webp",
  },
  smarturlink: {
    videoSrc: "/assets/demos/smarturlink.mp4",
    posterSrc: "/assets/demos/smarturlink.webp",
  },
  fabric: {
    videoSrc: "/assets/demos/fabric.mp4",
    posterSrc: "/assets/demos/fabric.webp",
  },
};
