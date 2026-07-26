export type CoupleInfo = {
  pretitle: string;
  names: string;
  monogram: string;
  dateLabel: string;
  dateTime: string;
  venueName: string;
  city: string;
  heroImage: string;
};

export type EventItem = {
  id: string;
  title: string;
  eyebrow: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  description: string;
  icon: "ring" | "music" | "glass" | "sparkle";
};

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type VenueInfo = {
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  directionsUrl: string;
};

export type RSVPSettings = {
  title: string;
  note: string;
  mailto: string;
};

export type InvitationContent = {
  couple: CoupleInfo;
  story: {
    enabled: boolean;
    eyebrow: string;
    title: string;
    body: string;
    quote: string;
  };
  countdown: {
    target: string;
    label: string;
  };
  events: EventItem[];
  venue: VenueInfo;
  gallery: GalleryImage[];
  rsvp: RSVPSettings;
  music: {
    src: string;
    label: string;
  };
  footer: {
    note: string;
    contact: string;
    credit: string;
  };
};

export const invitationContent: InvitationContent = {
  couple: {
    pretitle: "Together with their families",
    names: "Rohanth & Chaitra",
    monogram: "RC",
    dateLabel: "Sunday, August 23, 2026",
    dateTime: "2026-08-23T18:00:00+05:30",
    venueName: "The Adithya Grand Restaurant",
    city: "Mysore, Karnataka",
    heroImage: "/assets/images/hero/hero-invitation.jpg"
  },
  story: {
    enabled: true,
    eyebrow: "Our Story",
    title: "A quiet promise, held by candlelight.",
    body:
      "What began as a conversation over coffee became a thousand small rituals: walks by the water, handwritten notes, and the certainty that home is a person.",
    quote: "We would be honored to begin this next chapter surrounded by the people we love."
  },
  countdown: {
    target: "2026-08-23T18:00:00+05:30",
    label: "Until the evening begins"
  },
  events: [
    {
      id: "engagement",
      title: "Engagement Ceremony",
      eyebrow: "The Promise",
      date: "23 August 2026",
      time: "11:00 AM onwards",
      venue: "The Adithya Grand Restaurant",
      address: "Mysore, Karnataka",
      description: "An intimate ceremony followed by dinner beneath ivory florals.",
      icon: "ring"
    },
    {
      id: "reception",
      title: "Engagement Lunch",
      eyebrow: "The Toast",
      date: "23 August 2026",
      time: "1:00 PM onwards",
      venue: "The Adithya Grand Restaurant",
      address: "Mysore, Karnataka",
      description: "A celebratory lunch shared with family and friends.",
      icon: "sparkle"
    }
  ],
  venue: {
    name: "The Adithya Grand Restaurant",
    address: "#1, Opposite Passport Office, KRS main road, Metagalli, Mysore",
    city: "Mysore, Karnataka, India",
    lat: 41.0258,
    lng: 28.9795,
    directionsUrl: "https://www.google.com/maps/place/The+Adithya+Grand+Pure+Veg+Restaurant/@12.3457002,76.629818,17z/data=!4m6!3m5!1s0x3baf7b311cb6ed25:0x8b8431c7e42e8baa!8m2!3d12.3457002!4d76.629818!16s%2Fg%2F11wm_qb3mt?entry=ttu&g_ep=EgoyMDI2MDcyMi4wIKXMDSoASAFQAw%3D%3D"
  },
  gallery: [
    { src: "/assets/gallery/1.jpeg", alt: "Engaged couple portrait in a glowing floral frame", width: 360, height: 640 },
    { src: "/assets/gallery/2.jpeg", alt: "Couple under a festive balloon arch", width: 360, height: 640 },
    { src: "/assets/gallery/3.jpeg", alt: "Close memory with a warm candid smile", width: 360, height: 640 },
    { src: "/assets/gallery/4.jpeg", alt: "Selfie-style portrait at a temple entrance", width: 360, height: 640 },
    { src: "/assets/gallery/5.jpeg", alt: "Casual rooftop moment together at dusk", width: 360, height: 640 },
    { src: "/assets/gallery/6.jpeg", alt: "Celebration moment by the cake table", width: 360, height: 640 }
  ],
  rsvp: {
    title: "Kindly Respond",
    note: "Please reply by 1 June 2026 so every place card can be prepared with care.",
    mailto: "events@example.com"
  },
  music: {
    src: "/assets/audio/invitation%20audio.mpeg",
    label: "Invitation music"
  },
  footer: {
    note: "With love and gratitude, we cannot wait to celebrate with you.",
    contact: "events@example.com",
    credit: "Made with love"
  }
};
