"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { EnvelopeOpening } from "@/components/animation/EnvelopeOpening";
import { LoadingScreen } from "@/components/animation/LoadingScreen";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { EventDetailsSection } from "@/components/sections/EventDetailsSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MusicToggle } from "@/components/sections/MusicToggle";
import { MemoriesSection } from "@/components/sections/GallerySection";
import { VenueSection } from "@/components/sections/VenueSection";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!opened) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [opened]);

  return (
    <main>
      <AnimatePresence>{loading ? <LoadingScreen isVisible /> : null}</AnimatePresence>
      {!loading && !opened ? <EnvelopeOpening onOpened={() => setOpened(true)} /> : null}
      <div className={opened ? "opacity-100" : "opacity-0"}>
        <HeroSection />
        <CountdownSection />
        <EventDetailsSection />
        <MemoriesSection />
        <VenueSection />
        <FooterSection />
      </div>
      {opened ? <MusicToggle /> : null}
    </main>
  );
}
