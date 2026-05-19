// src/routes/index.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Ticket } from "lucide-react";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import coupleImg from "@/assets/hero-desktop.webp";
import coupleImgMobile from "@/assets/hero-mobile.webp";
import { GoldDivider, GoldRings } from "@/components/invite/Decor";
import SlideReveal from "@/components/animations/SlideReveal";
import { useEffect, useRef, useState } from "react";

const getLanding = createServerFn({ method: "GET" }).handler(async () => {
  const { data: event } = await supabaseAdmin.from("events").select("*").limit(1).maybeSingle();

  const { data: participants } = await supabaseAdmin
    .from("participants")
    .select("slug, full_name")
    .eq("status", "CONFIRMED")
    .limit(6);

  return { event, participants: participants ?? [] };
});

export const Route = createFileRoute("/")({
  loader: () => getLanding(),
  head: () => ({
    meta: [
      { title: "Billets digitaux — Événement culturel" },
      {
        name: "description",
        content:
          "Accédez à votre billet personnel avec QR code d'entrée et toutes les infos de l'événement.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { event, participants } = Route.useLoaderData();
  const imageRef = useRef<HTMLImageElement>(null);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  useEffect(() => {
    if (imageRef.current?.complete) {
      setIsImageLoaded(true);
    }
  }, []);

  return (
    <main className="min-h-screen bg-cream">
      <header className="px-6 py-5 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <Ticket className="w-6 h-6 text-gold" />
          <span className="font-serif italic text-lg">Billets numériques</span>
        </div>
        <Link to="/admin" className="label-caps text-gold">
          Organisateur
        </Link>
      </header>

      <section className="relative h-svh w-full overflow-hidden bg-[#241b17]">
        <picture>
          <source media="(max-width: 768px)" srcSet={coupleImgMobile as string} />
          <img
            ref={imageRef}
            src={coupleImg as string}
            alt={event?.title ?? "Événement culturel"}
            width={1920}
            height={1080}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              isImageLoaded ? "opacity-100" : "opacity-0"
            }`}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onLoad={() => setIsImageLoaded(true)}
          />
        </picture>
        <div className="absolute inset-0 bg-linear-to-b from-[#061449]/60" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <p className="label-caps opacity-95 mt-30 md:mt-40">Billets numériques</p>
          <h1 className="font-serif italic text-3xl md:text-7xl mt-8 md:mt-10">
            Votre accès à l'événement
          </h1>
          <GoldDivider />
          <p className="mt-4 max-w-md mx-auto opacity-90 leading-relaxed">
            Billet personnel avec QR code d'entrée, programme et toutes les informations de
            l'événement.
          </p>
          {participants.length > 0 && (
            <Link
              to="/invite/$slug"
              params={{ slug: participants[0]?.slug ?? "" }}
              className="pill pill-primary inline-block mt-8"
            >
              Voir un exemple de billet
            </Link>
          )}
        </div>
      </section>

      {event && (
        <section className="max-w-3xl mx-auto px-6 py-20">
          <div className="text-center">
            <SlideReveal direction="down" distance={50} duration={2} delay={0.1}>
              <p className="label-caps text-muted-foreground">Événement en cours</p>
            </SlideReveal>
            <SlideReveal direction="down" distance={50} duration={2} delay={0.1}>
              <h2 className="font-serif italic text-4xl mt-3">{event.title}</h2>
              <p className="text-gold mt-2">{event.organizer_name}</p>
            </SlideReveal>
          </div>

          {participants.length > 0 && (
            <ul className="mt-10 grid sm:grid-cols-2 gap-3">
              {participants.map((p: { slug: string; full_name: string }) => (
                <li key={p.slug}>
                  <Link
                    to="/invite/$slug"
                    params={{ slug: p.slug }}
                    className="block bg-white rounded-2xl p-5 hover:shadow-soft transition"
                  >
                    <p className="font-serif italic text-xl">{p.full_name}</p>
                    <p className="label-caps text-gold mt-1">Accéder à mon billet</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <footer className="text-center py-10 text-muted-foreground text-sm">
        <GoldRings className="w-10 h-5 text-gold mx-auto" />
        <p className="mt-3">Billets numériques sécurisés</p>
      </footer>
    </main>
  );
}
