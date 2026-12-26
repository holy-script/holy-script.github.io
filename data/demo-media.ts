export interface DemoMediaEntry {
  videoSrc: string;
  posterSrc?: string;
}

/**
 * Optional manifest of muted looping MP4 demo videos under public/assets/demos/.
 * Empty entries automatically fall back to WorkCardVisual so static exports never 404.
 */
export const DEMO_MEDIA: Partial<Record<string, DemoMediaEntry>> = {};
