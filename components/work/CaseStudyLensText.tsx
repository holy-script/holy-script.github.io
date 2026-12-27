"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSite } from "@/components/providers/SiteProviders";

interface CaseStudyLensTextProps {
  overview: string;
  technical: string;
  className?: string;
}

export function CaseStudyLensText({
  overview,
  technical,
  className = "",
}: CaseStudyLensTextProps) {
  const { readerLens } = useSite();
  const shouldReduce = useReducedMotion();
  const text = readerLens === "technical" ? technical : overview;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={readerLens}
        initial={shouldReduce ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduce ? undefined : { opacity: 0, y: -4 }}
        transition={{ duration: shouldReduce ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={`block ${className}`}
      >
        {text}
      </motion.span>
    </AnimatePresence>
  );
}
