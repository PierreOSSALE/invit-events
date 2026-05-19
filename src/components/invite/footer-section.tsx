// src/components/invite/footer-section.tsx
import SlideReveal from "../animations/SlideReveal";

interface Props {
  eventTitle?: string;
}

export function FooterSection({ eventTitle }: Props) {
  return (
    <footer className="px-6 py-16 text-center" style={{ background: "#1F4D3A" }}>
      <SlideReveal direction="down" distance={30} duration={1.2} delay={0.1}>
        <p className="mb-6 text-5xl">🌿</p>
        <p className="mx-auto max-w-sm font-serif italic text-2xl" style={{ color: "#F5F1E8" }}>
          {eventTitle ? `Merci d'avoir participé à ${eventTitle}.` : "Merci d'avoir participé."}
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-px w-12" style={{ background: "rgba(200,155,60,0.4)" }} />
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#C89B3C" }}>
            Ticket numérique sécurisé
          </span>
          <span className="h-px w-12" style={{ background: "rgba(200,155,60,0.4)" }} />
        </div>
        <p className="mt-6 text-xs" style={{ color: "rgba(245,241,232,0.35)" }}>
          Page personnelle du participant
        </p>
      </SlideReveal>
    </footer>
  );
}
