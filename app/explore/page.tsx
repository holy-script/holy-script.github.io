import type { Metadata } from "next";
import { ExploreStudio } from "@/components/explore/ExploreStudio";

export const metadata: Metadata = {
  title: "Explore — 5-Vibe Design, Color & Surface Studio",
  description:
    "Interactive design explorer comparing Deep Tide, Sea Mist, Twilight Cove, Driftwood Linen, and Ember Wood presets.",
  robots: { index: false, follow: false },
};

export default function ExplorePage() {
  return <ExploreStudio />;
}
