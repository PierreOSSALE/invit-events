// src/components/invite/welcome-section.tsx
import SlideReveal from "../animations/SlideReveal";

interface Props {
  eventTitle: string;
  organizerName: string;
  participantName: string;
  isCancelled?: boolean;
}

export function WelcomeSection({ eventTitle, organizerName, participantName, isCancelled }: Props) {
  return (
    <section className="relative overflow-hidden px-6 py-20 text-center">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #1F4D3A 0%, transparent 50%), radial-gradient(circle at 80% 20%, #C89B3C 0%, transparent 50%)",
        }}
      />

      <SlideReveal direction="down" distance={40} duration={1.4} delay={0.1}>
        <p className="mb-6 text-xs font-bold tracking-[0.4em] uppercase text-[#C89B3C]">
          {organizerName}
        </p>
      </SlideReveal>

      <SlideReveal direction="down" distance={40} duration={1.4} delay={0.2}>
        <h2 className="font-serif italic text-4xl text-[#1F4D3A] md:text-6xl">{eventTitle}</h2>
      </SlideReveal>

      <SlideReveal direction="down" distance={20} duration={1.2} delay={0.3}>
        <div className="my-8 flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-[#C89B3C]" />
          <span className="h-2 w-2 rounded-full bg-[#C89B3C]" />
          <span className="h-px w-16 bg-[#C89B3C]" />
        </div>
      </SlideReveal>

      <SlideReveal direction="down" distance={30} duration={1.4} delay={0.4}>
        {isCancelled ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-red-200 bg-white px-6 py-8 shadow-sm">
            <p className="font-serif italic text-2xl text-red-700">Votre ticket a été annulé.</p>
            <p className="mt-2 text-sm text-red-500/80">
              Contactez l'organisateur pour obtenir plus d'informations.
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-2xl rounded-3xl border border-[#1F4D3A]/10 bg-white px-6 py-8 shadow-sm">
            <p className="font-serif italic text-2xl text-[#1F4D3A]">
              Ticket confirmé, <span className="text-[#C89B3C]">{participantName}</span>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5B3A29]/70">
              Cette page vous est réservée. Elle contient votre QR personnel, votre statut, les
              informations de l'événement et, après la sortie, vos souvenirs photo.
            </p>
          </div>
        )}
      </SlideReveal>
    </section>
  );
}
