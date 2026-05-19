// src/components/invite/ticket-section.tsx
import { Check, X } from "lucide-react";
import SlideReveal from "../animations/SlideReveal";

interface Props {
  participantName: string;
  eventTitle: string;
  ticketCode: string;
  isCancelled: boolean;
}

export function TicketSection({ participantName, eventTitle, ticketCode, isCancelled }: Props) {
  return (
    <section className="px-6 py-12">
      <SlideReveal direction="down" distance={50} duration={1.4} delay={0.1}>
        {isCancelled ? (
          <div className="mx-auto max-w-sm rounded-3xl border-2 border-dashed border-red-300 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
              <X className="h-7 w-7 text-red-500" />
            </div>
            <p className="mt-4 font-serif italic text-2xl text-red-700">Ticket annulé</p>
            <p className="mt-2 text-sm text-red-500/80">
              Contactez l'organisateur pour plus d'informations.
            </p>
          </div>
        ) : (
          <div
            className="mx-auto max-w-sm"
            style={{ filter: "drop-shadow(0 8px 32px rgba(31,77,58,0.18))" }}
          >
            <div
              className="rounded-t-3xl px-8 pb-6 pt-8 text-white"
              style={{ background: "#1F4D3A" }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-white/60">
                  Ticket confirmé
                </span>
                <span
                  className="rounded-full px-3 py-1 text-xs font-bold"
                  style={{ background: "#C89B3C", color: "#fff" }}
                >
                  Valide
                </span>
              </div>

              <p className="font-serif italic text-3xl leading-tight" style={{ color: "#F5F1E8" }}>
                {eventTitle}
              </p>
              <p className="mt-1 text-sm text-white/50">{participantName}</p>

              <div className="mt-6 space-y-2 text-sm">
                {[
                  ["Titulaire", participantName],
                  ["Événement", eventTitle],
                  ["Code ticket", ticketCode],
                  ["Statut", "Ticket confirmée !"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span className="text-xs uppercase tracking-widest text-white/40">{label}</span>
                    <span className="text-right font-medium" style={{ color: "#F5F1E8" }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center" style={{ background: "#1F4D3A" }}>
              <div
                className="h-6 w-6 shrink-0 -ml-3 rounded-full"
                style={{ background: "#F5F1E8" }}
              />
              <div
                className="mx-2 flex-1 border-t-2 border-dashed"
                style={{ borderColor: "rgba(245,241,232,0.25)" }}
              />
              <div
                className="h-6 w-6 shrink-0 -mr-3 rounded-full"
                style={{ background: "#F5F1E8" }}
              />
            </div>

            <div className="rounded-b-3xl px-8 py-6" style={{ background: "#1F4D3A" }}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40">Numéro unique</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-[#C89B3C]">{ticketCode}</p>
                </div>
                <div
                  className="flex items-center gap-2 rounded-full px-4 py-2"
                  style={{ background: "rgba(200,155,60,0.15)" }}
                >
                  <Check className="h-4 w-4" style={{ color: "#C89B3C" }} />
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "#C89B3C" }}
                  >
                    Confirmé
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {["🚌 Transport", "🍽️ Nourriture", "🎟️ Accès"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full px-3 py-1 text-xs"
                    style={{ background: "rgba(245,241,232,0.1)", color: "rgba(245,241,232,0.72)" }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </SlideReveal>
    </section>
  );
}
