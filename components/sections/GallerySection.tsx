"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { eases, motionTimings } from "@/config/animations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { invitationContent } from "@/config/content";

export function MemoriesSection() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const images = invitationContent.gallery;

  useEffect(() => {
    if (images.length < 2) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActive((current) => (current + 1) % images.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [images.length]);

  if (!images.length) return null;

  return (
    <section id="memories" className="relative px-5 py-24 sm:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,248,224,0.06),transparent_32%),linear-gradient(180deg,rgba(8,31,22,0.96),rgba(6,24,18,0.98))]" aria-hidden />
      <div className="absolute inset-0 bg-paper-grain opacity-45 mix-blend-soft-light" aria-hidden />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="Memories" title="Our Beautiful Memories" />
        <div>
          <div className="foil-border relative overflow-hidden bg-emerald/12 p-3 backdrop-blur-sm sm:p-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.08),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(212,181,112,0.12),transparent_26%),linear-gradient(180deg,rgba(6,32,24,0.38),rgba(4,18,14,0.78))]" aria-hidden />
            <div className="absolute inset-0 bg-paper-grain opacity-30" aria-hidden />

            <div className="relative overflow-hidden border border-gold/18 bg-canvas/18">
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/12] lg:aspect-[4/5]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={images[active].src}
                    initial={{ opacity: 0, x: direction === 1 ? 28 : -28, scale: 0.985 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: direction === 1 ? -28 : 28, scale: 0.99 }}
                    transition={{ duration: motionTimings.standard, ease: eases.hush }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={images[active].src}
                      alt={images[active].alt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                      priority={active === 0}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
