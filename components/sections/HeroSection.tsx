"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { FloralParallax } from "@/components/animation/FloralParallax";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { invitationContent } from "@/config/content";
import { eases, motionTimings } from "@/config/animations";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "13%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const names = invitationContent.couple.names.split("");

  return (
    <section ref={ref} id="invitation" className="relative min-h-svh overflow-hidden px-5 py-10 sm:px-8">
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <Image
          src={invitationContent.couple.heroImage}
          alt={`${invitationContent.couple.names} invitation artwork`}
          fill
          sizes="100vw"
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/50 via-canvas/70 to-canvas" />
      </motion.div>
      <FloralParallax />
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl items-center justify-center">
        <motion.div style={{ y: cardY }} className="paper-surface foil-border relative w-full max-w-[430px] px-7 py-10 text-center sm:px-10">
          <div className="absolute inset-3 border border-gold/35" aria-hidden />
          <div className="relative">
            <p className="font-sans text-[0.66rem] uppercase tracking-[0.34em] text-emerald">{invitationContent.couple.pretitle}</p>
            <div className="relative mx-auto mt-6 grid h-24 w-24 place-items-center rounded-full border border-gold/60 text-gold shadow-[0_0_0_1px_rgba(201,174,100,0.16),0_0_0_10px_rgba(201,174,100,0.04)]">
              <span className="absolute inset-[10px] rounded-full border border-gold/18" aria-hidden />
              <span className="absolute left-1/2 top-1/2 h-10 w-px -translate-x-1/2 -translate-y-1/2 bg-gold/20" aria-hidden />
              <span className="relative font-display text-[2rem] leading-none tracking-[0.18em]">{invitationContent.couple.monogram}</span>
            </div>
            <p className="mt-6 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.34em] text-emerald/90">
              Engagement Party Of
            </p>
            <h1 className="mt-6 font-script text-6xl font-light leading-none text-ink sm:text-7xl" aria-label={invitationContent.couple.names}>
              {names.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.05 * index, duration: motionTimings.standard, ease: eases.hush }}
                  aria-hidden
                >
                  {letter}
                </motion.span>
              ))}
            </h1>
            <GoldDivider label="Save the Date" />
            <p className="mt-6 font-display text-3xl text-ink">{invitationContent.couple.dateLabel}</p>
            <p className="mt-5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-ink/85">
              {invitationContent.couple.venueName}
              <br />
              {invitationContent.couple.city}
            </p>
            <Button className="mt-8" onClick={() => document.getElementById("venue")?.scrollIntoView({ behavior: "smooth" })}>
              Scroll down for venue
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
