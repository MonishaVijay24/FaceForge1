"use client";

import gsap from "gsap";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { invitationContent } from "@/config/content";
import { Button } from "@/components/ui/Button";
import { useMusic } from "@/components/providers/MusicProvider";

export function EnvelopeOpening({ onOpened }: { onOpened: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const { play } = useMusic();

  const openEnvelope = useCallback(() => {
    if (opened) return;
    setOpened(true);
    void play();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.to(rootRef.current, { opacity: 0, duration: 0.45, onComplete: onOpened });
      return;
    }

    const timeline = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: onOpened });
    timeline
      .to(sealRef.current, { scale: 1.28, opacity: 0, filter: "blur(8px)", duration: 0.7 })
      .to(flapRef.current, { rotateX: -178, y: -8, duration: 1.2, transformOrigin: "50% 0%" }, "-=0.18")
      .to(cardRef.current, { y: "-62vh", scale: 1.04, duration: 1.45 }, "-=0.52")
      .to(rootRef.current, { opacity: 0, filter: "blur(12px)", duration: 0.9 }, "-=0.25");
  }, [onOpened, opened, play]);

  useEffect(() => {
    const timer = window.setTimeout(openEnvelope, 4800);
    return () => window.clearTimeout(timer);
  }, [openEnvelope]);

  return (
    <section
      ref={rootRef}
      className="fixed inset-0 z-40 grid min-h-svh place-items-center overflow-hidden bg-canvas px-6"
      aria-label="Open the engagement invitation"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,hsl(var(--color-gold)/0.16),transparent_35%),linear-gradient(180deg,hsl(var(--color-velvet)),hsl(var(--color-canvas)))]" />
      <div className="relative w-full max-w-[390px] perspective-[1400px]">
        <div className="absolute left-1/2 top-[300px] z-30 -translate-x-1/2 text-center">
          <Button variant="primary" className="font-semibold text-ink shadow-foil ring-1 ring-gold/35" onClick={openEnvelope}>
            Tap to open
          </Button>
        </div>
        <div ref={cardRef} className="absolute left-1/2 top-24 z-0 h-[420px] w-[78%] -translate-x-1/2 rounded-t-sm border border-gold/40 bg-paper p-5 shadow-foil">
          <Image
            src="/assets/images/hero/invitation-open.jpg"
            alt="Invitation card preview"
            fill
            sizes="310px"
            className="object-cover opacity-90"
            priority
          />
          <div className="absolute inset-4 border border-gold/45" />
        </div>
        <div className="relative z-10 mt-44 h-64 rounded-sm border border-gold/45 bg-emerald shadow-foil">
          <div className="absolute inset-0 bg-paper-grain opacity-40" />
          <div className="absolute inset-x-0 bottom-0 h-32 border-t border-gold/35 bg-velvet/95" />
          <div
            ref={flapRef}
            className="absolute inset-x-0 top-0 h-36 origin-top bg-[linear-gradient(145deg,hsl(var(--color-paper)/0.92),hsl(var(--color-champagne)/0.82))] [clip-path:polygon(0_0,100%_0,50%_100%)]"
          />
          <div ref={sealRef} className="absolute left-1/2 top-20 z-20 grid h-20 w-20 -translate-x-1/2 place-items-center rounded-full border border-gold/70 bg-emerald text-gold shadow-foil">
            <span className="font-display text-2xl">{invitationContent.couple.monogram}</span>
          </div>
        </div>
        <p className="mt-12 text-center font-sans text-[0.62rem] uppercase tracking-[0.34em] text-muted">A private invitation awaits</p>
      </div>
    </section>
  );
}
