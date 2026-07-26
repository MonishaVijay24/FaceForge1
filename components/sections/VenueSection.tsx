import { SectionHeading } from "@/components/ui/SectionHeading";
import { invitationContent } from "@/config/content";

export function VenueSection() {
  const { venue } = invitationContent;

  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    venue.directionsUrl
  )}`;

  return (
    <section id="venue" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Venue" title={venue.name} />

        <div className="mt-12 grid overflow-hidden border border-gold/35 bg-paper/5 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Google Map */}
          <div className="relative min-h-[360px] bg-paper">
            <iframe
              title={`${venue.name} map`}
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3897.5551544850427!2d76.629818!3d12.3457002!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf7b311cb6ed25%3A0x8b8431c7e42e8baa!2sThe%20Adithya%20Grand%20Pure%20Veg%20Restaurant!5e0!3m2!1sen!2sin!4v1785080195958!5m2!1sen!2sin"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />

            <div className="pointer-events-none absolute inset-0 border border-gold/20" />
          </div>

          {/* Venue Details */}
          <div className="p-8 sm:p-12">
            <p className="font-sans text-[0.65rem] uppercase tracking-[0.34em] text-gold">
              Arrival
            </p>

            <h3 className="mt-5 font-script text-5xl font-light text-paper">
              {venue.name}
            </h3>

            <div className="mt-6 flex items-center gap-5">
              <div className="flex-1">
                <p className="leading-8 text-paper/74">
                  {venue.address}
                </p>

                <p className="text-paper/74">
                  {venue.city}
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-gold/35 bg-paper p-2">
                <img
                  src={qrSrc}
                  alt={`QR code for ${venue.name}`}
                  width={132}
                  height={132}
                  className="h-[132px] w-[132px] object-contain"
                />
              </div>
            </div>

            <a
              href={venue.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex text-sm text-gold underline-offset-4 hover:underline"
            >
              Click here for directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}