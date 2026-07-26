"use client";

import { motion } from "framer-motion";
import { eases, motionTimings } from "@/config/animations";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  className
}: {
  eyebrow: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="font-sans text-[0.68rem] uppercase tracking-[0.36em] text-gold"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: motionTimings.ceremonial, ease: eases.hush }}
        viewport={{ once: true, margin: "-80px" }}
        className="mt-4 font-script text-5xl font-light leading-none text-paper sm:text-6xl"
      >
        {title}
      </motion.h2>
    </div>
  );
}
