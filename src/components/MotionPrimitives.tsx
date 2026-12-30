"use client";

import React from "react";
import { MotionConfig, motion } from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/**
 * Wraps the entire app in MotionConfig so reduced-motion settings are always honored.
 */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.75, ease: EASE_EDITORIAL }}>
      {children}
    </MotionConfig>
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Slow, quiet fade-in on scroll for editorial sections and product grids.
 */
export function Reveal({ children, className = "", delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
