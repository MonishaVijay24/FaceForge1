"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { invitationContent } from "@/config/content";
import { rsvpSchema, submitRSVP, type RSVPFormValues } from "@/lib/rsvp";

export function RSVPSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = rsvpSchema.safeParse({
      name: form.get("name"),
      guests: form.get("guests"),
      attending: form.get("attending"),
      message: form.get("message")
    });

    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((issue) => [issue.path[0], issue.message])));
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      await submitRSVP(parsed.data as RSVPFormValues, invitationContent.rsvp.mailto);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="rsvp" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="RSVP" title={invitationContent.rsvp.title} />
        <div className="foil-border mt-12 bg-paper/8 p-6 backdrop-blur sm:p-9">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center"
              >
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/50 text-gold">
                  <Check />
                </div>
                <h3 className="mt-6 font-script text-5xl text-paper">Your response is received.</h3>
                <p className="mx-auto mt-4 max-w-md leading-7 text-paper/70">Thank you. We are preparing every detail with care.</p>
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} className="space-y-5">
                <p className="text-center leading-7 text-paper/72">{invitationContent.rsvp.note}</p>
                <label className="block">
                  <span className="mb-2 block font-sans text-[0.62rem] uppercase tracking-[0.28em] text-gold">Name</span>
                  <Input name="name" placeholder="Your full name" aria-invalid={Boolean(errors.name)} />
                  {errors.name ? <span className="mt-2 block text-sm text-blush">{errors.name}</span> : null}
                </label>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-sans text-[0.62rem] uppercase tracking-[0.28em] text-gold">Guests</span>
                    <Input name="guests" type="number" min="1" max="6" defaultValue="1" aria-invalid={Boolean(errors.guests)} />
                  </label>
                  <fieldset>
                    <legend className="mb-2 block font-sans text-[0.62rem] uppercase tracking-[0.28em] text-gold">Attendance</legend>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="cursor-pointer border border-gold/30 bg-paper/90 px-4 py-3 text-center text-ink">
                        <input className="sr-only" type="radio" name="attending" value="yes" /> Joyfully yes
                      </label>
                      <label className="cursor-pointer border border-gold/30 bg-paper/90 px-4 py-3 text-center text-ink">
                        <input className="sr-only" type="radio" name="attending" value="no" /> Regretfully no
                      </label>
                    </div>
                    {errors.attending ? <span className="mt-2 block text-sm text-blush">{errors.attending}</span> : null}
                  </fieldset>
                </div>
                <label className="block">
                  <span className="mb-2 block font-sans text-[0.62rem] uppercase tracking-[0.28em] text-gold">Message</span>
                  <Textarea name="message" placeholder="Dietary notes or a message for the couple" />
                </label>
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Sending" : "Send RSVP"}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
