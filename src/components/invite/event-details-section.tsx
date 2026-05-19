// src/components/invite/event-details-section.tsx
import { useMemo } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Countdown } from "./Countdown";
import SlideReveal from "../animations/SlideReveal";

interface Props {
  date: string;
  venue: string;
  address: string;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function formatTime(date: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

function DetailCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-[#1F4D3A]/10 bg-white p-5 px-4 shadow-sm">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
        style={{ background: "#1F4D3A" }}
      >
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-[#C89B3C]">{label}</p>
        <p className="mt-0.5 font-serif text-lg text-[#1F4D3A]">{value}</p>
      </div>
    </div>
  );
}

export function EventDetailsSection({ date, venue, address }: Props) {
  const title = useMemo(() => formatDate(date), [date]);
  const time = useMemo(() => formatTime(date), [date]);

  return (
    <section className="mx-auto max-w-5xl py-16 bg-amber-300">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <SlideReveal direction="down" distance={40} duration={1.2} delay={0.1}>
          <DetailCard icon={<Calendar className="h-5 w-5" />} label="Date" value={title} />
        </SlideReveal>

        <SlideReveal direction="down" distance={40} duration={1.2} delay={0.15}>
          <DetailCard icon={<Clock className="h-5 w-5" />} label="Heure" value={time} />
        </SlideReveal>

        <SlideReveal direction="down" distance={40} duration={1.2} delay={0.2}>
          <DetailCard
            icon={<MapPin className="h-5 w-5" />}
            label="Lieu"
            value={`${venue} — ${address}`}
          />
        </SlideReveal>

        <div className="md:col-span-3">
          <SlideReveal direction="down" distance={40} duration={1.2} delay={0.25}>
            <Countdown target={date} />
          </SlideReveal>
        </div>
      </div>
    </section>
  );
}
