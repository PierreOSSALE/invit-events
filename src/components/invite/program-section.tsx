// src/components/invite/program-section.tsx
import SlideReveal from "../animations/SlideReveal";

const experiences = [
  {
    emoji: "🦁",
    title: "Rencontres animales",
    desc: "Lions, éléphants, girafes, zèbres — une faune exceptionnelle à portée de regard.",
    color: "#1F4D3A",
  },
  {
    emoji: "🍽️",
    title: "Pause déjeuner",
    desc: "Buffet savoureux, spécialités locales et espace détente au cœur du parc.",
    color: "#5B3A29",
  },
  {
    emoji: "📸",
    title: "Spots photos",
    desc: "Points panoramiques exclusifs pour des souvenirs inoubliables avec le groupe.",
    color: "#1F4D3A",
  },
  {
    emoji: "🚌",
    title: "Voyage collectif",
    desc: "Ambiance étudiante, musique, networking et bonne humeur garantis.",
    color: "#5B3A29",
  },
];

export function ProgramSection() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <SlideReveal direction="down" distance={40} duration={1.5} delay={0.1}>
        <div className="text-center mb-12">
          <p
            className="text-xs font-bold tracking-[0.4em] uppercase mb-3"
            style={{ color: "#C89B3C" }}
          >
            L'expérience complète
          </p>
          <h2 className="font-serif italic text-4xl" style={{ color: "#1F4D3A" }}>
            Ce qui vous attend
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="h-px w-16" style={{ background: "#C89B3C" }} />
            <svg width="8" height="8" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="2.5" fill="#C89B3C" />
            </svg>
            <span className="h-px w-16" style={{ background: "#C89B3C" }} />
          </div>
        </div>
      </SlideReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-amber-200">
        {experiences.map((exp, i) => (
          <SlideReveal
            key={exp.title}
            direction="down"
            distance={40}
            duration={1.5}
            delay={0.1 + i * 0.08}
          >
            <div
              className="group relative rounded-3xl p-7 overflow-hidden transition-transform duration-300 hover:-translate-y-1"
              style={{ background: exp.color }}
            >
              {/* Subtle texture circle */}
              <div
                className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full opacity-10"
                style={{ background: "#C89B3C" }}
              />
              <p className="text-4xl mb-4">{exp.emoji}</p>
              <p className="font-serif italic text-xl text-white mb-2">{exp.title}</p>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(245,241,232,0.65)" }}>
                {exp.desc}
              </p>
            </div>
          </SlideReveal>
        ))}
      </div>
    </section>
  );
}
