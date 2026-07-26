"use client";

import { MotionConfig, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { eases, motionTimings } from "@/config/animations";

export function MotionConfigProvider({ children }: PropsWithChildren) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig
      reducedMotion={shouldReduceMotion ? "always" : "never"}
      transition={{ duration: motionTimings.standard, ease: eases.silk }}
    >
      {children}
    </MotionConfig>
  );
}
