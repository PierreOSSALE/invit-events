// src/components/invite/timeline-section.tsx
import SlideReveal from "../animations/SlideReveal";

const steps = [
  { time: "09h30", label: "Départ", icon: "🚌", note: "Point de rendez-vous confirmé" },
  { time: "11h00", label: "Arrivée", icon: "🗺️", note: "Accueil et installation" },
  { time: "11h30", label: "Visite libre", icon: "🦁", note: "Découverte du parc en groupe" },
  { time: "14h00", label: "Pause déjeuner", icon: "🍽️", note: "Moment détente et repas" },
  { time: "15h30", label: "Photos & activités", icon: "📸", note: "Souvenirs et ambiance" },
  { time: "17h00", label: "Retour", icon: "🌅", note: "Fin de la sortie" },
];

export function TimelineSection() {
  return (
    <section className="mx-auto max-w-xl px-6 py-20">
      <SlideReveal direction="down" distance={40} duration={1.2} delay={0.1}>
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.4em] uppercase text-[#C89B3C]">
            Programme du jour
          </p>
          <h2 className="font-serif italic text-4xl text-[#1F4D3A]">Le parcours de l'aventure</h2>
        </div>
      </SlideReveal>

      <div className="relative">
        <div
          className="absolute left-22 top-0 bottom-0 w-px"
          style={{ background: "linear-gradient(to bottom, #C89B3C, rgba(200,155,60,0.1))" }}
        />

        <div className="space-y-8">
          {steps.map((step, i) => (
            <SlideReveal
              key={step.time}
              direction="down"
              distance={30}
              duration={1.1}
              delay={0.05 * i}
            >
              <div className="flex items-start gap-6">
                <div className="w-16 shrink-0 text-right">
                  <span className="text-xs font-bold tabular-nums text-[#C89B3C]">{step.time}</span>
                </div>

                <div className="relative z-10 mt-0.5 shrink-0">
                  <div
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 bg-[#F5F1E8] text-sm"
                    style={{ borderColor: "#C89B3C" }}
                  >
                    {step.icon}
                  </div>
                </div>

                <div className="flex-1 pb-2">
                  <p className="font-serif italic text-lg text-[#1F4D3A]">{step.label}</p>
                  <p className="mt-0.5 text-sm text-[#5B3A29]/60">{step.note}</p>
                </div>
              </div>
            </SlideReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
