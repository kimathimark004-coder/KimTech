"use client";

import { motion, useReducedMotion } from "motion/react";

export function AmbientGlow() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="hero-glow"
      aria-hidden="true"
      initial={false}
      animate={
        prefersReducedMotion
          ? { opacity: 0.72, scale: 1 }
          : { opacity: [0.62, 0.82, 0.62], scale: [1, 1.045, 1] }
      }
      transition={{
        duration: 22,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror",
      }}
    />
  );
}
