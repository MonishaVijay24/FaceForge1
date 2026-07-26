"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function FloralParallax({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const items = gsap.utils.toArray<HTMLElement>("[data-floral]", root);
    const ctx = gsap.context(() => {
      items.forEach((item, index) => {
        gsap.to(item, {
          y: index % 2 === 0 ? -52 : 42,
          rotate: index % 2 === 0 ? -4 : 4,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <svg data-floral className="absolute -left-16 top-24 h-56 w-56 text-gold/25" viewBox="0 0 160 160" fill="none">
        <path d="M82 138C60 102 62 56 96 22M76 98c-20-8-34-22-42-42 24 2 40 14 48 34M91 73c18-14 36-18 54-10-12 20-29 29-51 26" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg data-floral className="absolute -right-12 top-1/3 h-64 w-64 text-champagne/20" viewBox="0 0 180 180" fill="none">
        <path d="M64 154c14-44 39-84 86-121M91 91c-24 1-43-8-58-28 25-8 47-2 65 18M112 74c3-25 17-44 42-57 8 28 1 50-22 66" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
