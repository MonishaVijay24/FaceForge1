import { z } from "zod";

export const rsvpSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  guests: z.coerce.number().int().min(1).max(6),
  attending: z.enum(["yes", "no"], { required_error: "Please choose an attendance option." }),
  message: z.string().max(500).optional()
});

export type RSVPFormValues = z.infer<typeof rsvpSchema>;

export async function submitRSVP(values: RSVPFormValues, mailto: string) {
  const endpoint = process.env.NEXT_PUBLIC_RSVP_ENDPOINT;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      throw new Error("RSVP submission failed.");
    }

    return;
  }

  const subject = encodeURIComponent(`RSVP from ${values.name}`);
  const body = encodeURIComponent(
    `Name: ${values.name}\nGuests: ${values.guests}\nAttending: ${values.attending}\nMessage: ${values.message ?? ""}`
  );
  window.location.href = `mailto:${mailto}?subject=${subject}&body=${body}`;
}
