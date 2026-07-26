"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { revealVariants } from "@/config/animations";
import { cn } from "@/lib/utils";

export function ScrollReveal({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <motion.div
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-90px" }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
