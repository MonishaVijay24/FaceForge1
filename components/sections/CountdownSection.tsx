"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { invitationContent } from "@/config/content";
import { formatTwoDigits } from "@/lib/utils";
import { useCountdown } from "@/hooks/useCountdown";
import { eases, motionTimings } from "@/config/animations";

const labels = [
  { key: "days", label: "DAYS" },
  { key: "hours", label: "HOURS" },
  { key: "minutes", label: "MINUTES" },
  { key: "seconds", label: "SECONDS" }
] as const;

export function CountdownSection() {
  const backgroundImage = invitationContent.gallery[0]?.src ?? "/assets/gallery/1.jpeg";
  const countdown = useCountdown(invitationContent.countdown.target);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
    }, 20000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="countdown" className="relative min-h-svh overflow-hidden px-5 py-8 sm:px-8">
      <div className="absolute inset-0">
        <Image src={backgroundImage} alt="Invitation background" fill sizes="100vw" className="object-cover object-center" priority={false} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,20,14,0.25),rgba(6,18,12,0.72)_68%,rgba(3,10,7,0.95))]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-sans text-[0.72rem] uppercase tracking-[0.45em] text-gold/90 sm:text-[0.8rem]"
        >
          COUNTDOWN
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: motionTimings.ceremonial, ease: eases.hush }}
          viewport={{ once: true }}
          className="mt-8 max-w-4xl font-display text-[3.1rem] leading-[0.95] tracking-[-0.03em] text-paper sm:text-[4.6rem] lg:text-[5.4rem]"
        >
          {invitationContent.countdown.label}
        </motion.h2>

        <div className="mt-12 grid w-full grid-cols-2 gap-4 sm:mt-14 sm:grid-cols-4 sm:gap-6 lg:max-w-5xl">
          {labels.map((label, index) => (
            <motion.div
              key={label.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * index, duration: 0.65, ease: eases.hush }}
              viewport={{ once: true }}
              className="border border-gold/35 bg-[rgba(23,36,28,0.34)] px-4 py-8 backdrop-blur-sm"
            >
              <span className="block font-display text-[2.7rem] leading-none tracking-[-0.03em] text-champagne sm:text-[3.4rem]">
                {label.key === "days" ? countdown.days : formatTwoDigits(countdown[label.key])}
              </span>
              <span className="mt-3 block font-sans text-[0.7rem] uppercase tracking-[0.32em] text-paper/72 sm:text-[0.75rem]">
                {label.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.button
          type="button"
          aria-label="Scroll to the next section"
          onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55, ease: eases.hush }}
          className="mt-10 text-gold transition-transform duration-300 hover:translate-y-1"
        >
          <ChevronDown size={34} strokeWidth={2.2} />
        </motion.button>
      </div>
    </section>
  );
}
