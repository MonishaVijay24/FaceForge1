"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { invitationContent } from "@/config/content";
import { formatTwoDigits } from "@/lib/utils";
import { useCountdown } from "@/hooks/useCountdown";

const labels = ["days", "hours", "minutes", "seconds"] as const;

export function CountdownSection() {
  const countdown = useCountdown(invitationContent.countdown.target);

  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Countdown" title={invitationContent.countdown.label} />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {labels.map((label) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="foil-border bg-paper/5 px-4 py-7 text-center backdrop-blur"
            >
              <motion.span
                key={countdown[label]}
                initial={{ opacity: 0, y: -12, filter: "blur(7px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="block font-display text-5xl text-gold"
              >
                {label === "days" ? countdown[label] : formatTwoDigits(countdown[label])}
              </motion.span>
              <span className="mt-3 block font-sans text-[0.64rem] uppercase tracking-[0.3em] text-muted">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
