"use client";

import { GlassWater, Gem, Music2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { invitationContent, type EventItem } from "@/config/content";

const icons: Record<EventItem["icon"], typeof Gem> = {
  ring: Gem,
  music: Music2,
  glass: GlassWater,
  sparkle: Sparkles
};

export function EventDetailsSection() {
  return (
    <section id="events" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Itinerary" title="The Celebrations" />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {invitationContent.events.map((event, index) => {
            const Icon = icons[event.icon];
            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: index * 0.12, duration: 0.9 }}
                viewport={{ once: true, margin: "-80px" }}
                className="foil-border relative overflow-hidden bg-paper/7 p-7 backdrop-blur"
              >
                <div className="absolute right-5 top-5 text-gold/25">
                  <Icon size={42} strokeWidth={1} />
                </div>
                <p className="font-sans text-[0.62rem] uppercase tracking-[0.32em] text-gold">{event.eyebrow}</p>
                <h3 className="mt-5 font-script text-5xl font-light text-paper">{event.title}</h3>
                <dl className="mt-7 space-y-4 text-sm text-paper/78">
                  <div>
                    <dt className="font-sans text-[0.6rem] uppercase tracking-[0.28em] text-muted">Date</dt>
                    <dd className="mt-1 font-display text-xl text-paper">{event.date} at {event.time}</dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[0.6rem] uppercase tracking-[0.28em] text-muted">Venue</dt>
                    <dd className="mt-1">{event.venue}<br />{event.address}</dd>
                  </div>
                </dl>
                <p className="mt-6 leading-7 text-paper/70">{event.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
