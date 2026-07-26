"use client";

import { motion } from "framer-motion";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { invitationContent } from "@/config/content";

export function FooterSection() {
  return (
    <footer className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <motion.svg
          viewBox="0 0 420 80"
          className="mx-auto h-20 w-full max-w-md text-gold"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          viewport={{ once: true }}
          aria-hidden
        >
          <motion.path
            d="M20 42C82 8 112 74 164 42S234 8 280 42s76 28 120-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </motion.svg>
        <div className="mx-auto mt-2 grid h-20 w-20 place-items-center rounded-full border border-gold/55 text-gold">
          <span className="font-display text-3xl">{invitationContent.couple.monogram}</span>
        </div>
        <h2 className="mt-8 font-script text-6xl font-light text-paper">{invitationContent.couple.names}</h2>
        <p className="mx-auto mt-5 max-w-md leading-7 text-paper/72">{invitationContent.footer.note}</p>
        <div className="my-8">
          <GoldDivider />
        </div>
        <a href={`mailto:${invitationContent.footer.contact}`} className="font-sans text-[0.68rem] uppercase tracking-[0.3em] text-gold">
          {invitationContent.footer.contact}
        </a>
        <p className="mt-8 text-xs uppercase tracking-[0.24em] text-muted">{invitationContent.footer.credit}</p>
      </div>
    </footer>
  );
}
