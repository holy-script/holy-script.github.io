"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface StaggerRevealProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

/**
 * Frame-offset stagger reveal with micro-bounce settle (transform + opacity only).
 * Instant render under prefers-reduced-motion.
 */
export function StaggerReveal({
  children,
  index = 0,
  className = "",
}: StaggerRevealProps) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: 14, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.045, 0.36),
        ease: [0.34, 1.32, 0.64, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
