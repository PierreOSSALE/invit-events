// src/components/invite/hero-section.tsx
import { useEffect, useRef, useState } from "react";
import { IoMdArrowDown } from "react-icons/io";
import eventHero from "@/assets/hero-desktop.webp";
import eventHeroMobile from "@/assets/hero-mobile.webp";

interface Props {
  eventTitle: string;
  organizerName: string;
  participantName: string;
  isCancelled?: boolean;
}

export function HeroSection({ eventTitle, organizerName, participantName, isCancelled }: Props) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imageRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <section className="relative min-h-svh w-full overflow-hidden bg-forest">
      <picture>
        <source media="(max-width: 768px)" srcSet={eventHeroMobile as string} />
        <img
          ref={imageRef}
          src={eventHero as string}
          alt={eventTitle}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          onLoad={() => setLoaded(true)}
        />
      </picture>

      <div className="absolute bottom-0 w-full h-170 to-black/90 md:to-black/70 bg-linear-to-b md:bg-linear-to-b" />

      {isCancelled && (
        <div className="absolute top-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-red-600/90 px-6 py-2 text-xs font-bold tracking-widest uppercase text-white">
          Ticket annulé
        </div>
      )}

      <div className="relative z-10 flex min-h-svh flex-col items-center justify-between px-2 md:px-6 py-12 text-center text-white md:-ml-16 -mt-10">
        <div className="mt-10 flex flex-col items-center gap-3">
          <div
            className="rounded-full border border-gold text px-5 py-2 text-sm font-bold tracking-[0.3em] uppercase shadow-lg shadow-amber-400 mb-4"
            style={{
              background: "rgba(200,155,60,0.12)",
            }}
          >
            Ticket personnel
          </div>
          <p className="text-sm tracking-[0.35em] uppercase text-white/70">{organizerName}</p>
        </div>

        <div className="flex max-w-3xl flex-col items-center gap-5">
          <p className="text-xs font-medium tracking-[0.45em] uppercase text-cream text-shadow-xs text-shadow-cream">
            Bonjour {participantName}
          </p>
          <h1 className="font-serif italic text-[42px] leading-none md:text-8xl font-medium  text-gold-light ">
            {eventTitle}
          </h1>
          <p className="text-sm tracking-[0.35em] uppercase font-medium text-cream">
            Accès confirmé · QR personnel
          </p>
        </div>

        <button
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
          className="flex flex-col items-center gap-2 opacity-85 transition-opacity hover:opacity-100"
          aria-label="Défiler"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-white">
            Découvrir votre ticket
          </span>
          <IoMdArrowDown className="animate-bounce text-2xl text-cream" />
        </button>
      </div>
    </section>
  );
}
