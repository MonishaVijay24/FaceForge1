"use client";

import { motion } from "framer-motion";
import { invitationContent } from "@/config/content";

export function LoadingScreen({ isVisible }: { isVisible: boolean }) {
  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-canvas"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      aria-label="Invitation loading"
    >
      <div className="text-center">
        <motion.svg
          width="112"
          height="112"
          viewBox="0 0 112 112"
          className="mx-auto text-gold"
          initial="hidden"
          animate="visible"
        >
          <motion.circle
            cx="56"
            cy="56"
            r="48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            variants={{
              hidden: { pathLength: 0, opacity: 0.2 },
              visible: { pathLength: 1, opacity: 1 }
            }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
          <motion.text
            x="56"
            y="64"
            textAnchor="middle"
            className="fill-current font-display text-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.9 }}
          >
            {invitationContent.couple.monogram}
          </motion.text>
        </motion.svg>
        <motion.p
          className="mt-6 font-sans text-[0.68rem] uppercase tracking-[0.42em] text-champagne/80"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          The Engagement Of
        </motion.p>
        <motion.div className="mx-auto mt-8 h-px w-52 overflow-hidden bg-gold/15">
          <motion.span
            className="block h-full bg-gold"
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 1.7, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
