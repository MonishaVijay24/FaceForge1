"use client";

import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { useMusic } from "@/components/providers/MusicProvider";

export function MusicToggle() {
  const { isPlaying, isReady, toggle } = useMusic();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={isPlaying ? "Pause background music" : "Play background music"}
      className="fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full border border-gold/45 bg-paper/10 text-paper shadow-foil backdrop-blur-md transition hover:border-gold hover:bg-paper/15"
      animate={isPlaying ? { scale: [1, 1.05, 1] } : { scale: 1 }}
      transition={{ duration: 1.8, repeat: isPlaying ? Infinity : 0 }}
      disabled={!isReady}
    >
      {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </motion.button>
  );
}
