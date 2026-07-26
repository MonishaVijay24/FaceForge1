"use client";

import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { invitationContent } from "@/config/content";

export function StorySection() {
  if (!invitationContent.story.enabled) return null;

  return (
    <section id="story" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow={invitationContent.story.eyebrow} title={invitationContent.story.title} />
        <ScrollReveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="font-display text-xl leading-9 text-paper/82">{invitationContent.story.body}</p>
          <p className="mt-8 font-script text-4xl leading-tight text-gold">{invitationContent.story.quote}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
