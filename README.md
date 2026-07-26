# Luxury Engagement Invitation

A production-ready Next.js 15 engagement invitation with a cinematic envelope entry, dark jewel-toned theme, smooth scroll, Framer Motion reveals, GSAP timelines, gallery lightbox, RSVP form, venue map, and editable content.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit Invitation Content

All names, dates, story copy, events, venue details, gallery alt text, RSVP copy, music path, and footer text live in `config/content.ts`. Non-developers should be able to update the invitation by editing that file only.

## Swap Images And Music

Hero images live in `public/assets/images/hero/`. Gallery images live in `public/assets/gallery/` and are referenced in `config/content.ts`.

Replace `public/assets/audio/theme.mp3` with your chosen licensed music file. Browsers require a tap before audio can play, so the floating music button starts playback after guest interaction.

## Theme And Fonts

Theme colors and font stacks are CSS variables in `app/globals.css` and Tailwind tokens in `tailwind.config.ts`. This keeps the build offline-safe while still making the typography easy to swap in one place.

## RSVP Backend

By default, the RSVP form opens a `mailto:` draft using the address in `config/content.ts`. To post to Formspree, Getform, EmailJS, Supabase Edge Functions, or another backend, set:

```bash
NEXT_PUBLIC_RSVP_ENDPOINT=https://your-endpoint.example
```

The swappable handler is in `lib/rsvp.ts`.

## Google Maps

Set the browser-safe Maps key in Vercel or `.env.local`:

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

Without a key, the venue section displays an elegant fallback and keeps the directions link active.

## Deploy To Vercel

Build command: `npm run build`

Install command: `npm install`

Environment variables:

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
NEXT_PUBLIC_RSVP_ENDPOINT=
NEXT_PUBLIC_SITE_URL=
```
