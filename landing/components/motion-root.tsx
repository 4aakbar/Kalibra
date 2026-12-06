"use client";

import { MotionConfig } from "motion/react";

/** Turns off transform animations for visitors with prefers-reduced-motion. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
