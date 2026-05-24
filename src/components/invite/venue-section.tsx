// src/components/invite/venue-section.tsx
import { Navigation } from "lucide-react";
import venueImg from "@/assets/venue.jpg";
import SlideReveal from "../animations/SlideReveal";

interface Props {
  venue: string;
  address: string;
  mapUrl?: string | null;
}

export function VenueSection({ venue, address, mapUrl }: Props) {
  const directionsUrl =
    mapUrl ??
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue + " " + address)}`;
  const embedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(venue + " " + address)}&t=k&z=17&output=embed`;

  return (
    <section className="mx-auto max-w-5xl px-6 pt-16">
      <SlideReveal direction="down" distance={30} duration={1.2} delay={0.1}>
        <div className="text-center">
          <h2 className="text-4xl font-serif italic text-[#1F4D3A]">Lieu de l'événement</h2>
          <div className="my-6 flex items-center justify-center gap-4">
            <span className="h-px w-16 bg-[#C89B3C]" />
            <span className="h-2 w-2 rounded-full bg-[#C89B3C]" />
            <span className="h-px w-16 bg-[#C89B3C]" />
          </div>
        </div>
      </SlideReveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
        <SlideReveal direction="down" distance={30} duration={1.2} delay={0.15}>
          <div>
            <div className="overflow-hidden rounded-3xl transition-transform duration-500 hover:scale-[1.01]">
              <img src={venueImg} alt={venue} className="h-56 w-full object-cover md:h-72" />
            </div>
            <p className="mt-4 text-center text-[#5B3A29]/70">
              {venue}
              <br />
              <span className="text-sm">{address}</span>
            </p>
          </div>
        </SlideReveal>

        <SlideReveal direction="down" distance={30} duration={1.2} delay={0.2}>
          <div>
            <div className="overflow-hidden rounded-3xl border border-[#1F4D3A]/10 bg-white shadow-sm">
              <iframe
                src={embedMapUrl}
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                title={`Carte de ${venue}`}
              />
            </div>

            <div className="mt-6">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F4D3A] px-5 py-3 text-sm font-bold text-[#F5F1E8] transition-opacity hover:opacity-95"
              >
                <Navigation className="h-4 w-4" />
                Ouvrir l'itinéraire
              </a>
            </div>
          </div>
        </SlideReveal>
      </div>
    </section>
  );
}
