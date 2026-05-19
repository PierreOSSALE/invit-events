// src/components/invite/Countdown.tsx
import { useEffect, useMemo, useState } from "react";

function diff(target: number) {
  const now = Date.now();
  let delta = Math.max(0, target - now);

  const days = Math.floor(delta / 86400000);
  delta -= days * 86400000;

  const hours = Math.floor(delta / 3600000);
  delta -= hours * 3600000;

  const minutes = Math.floor(delta / 60000);
  delta -= minutes * 60000;

  const seconds = Math.floor(delta / 1000);

  return { days, hours, minutes, seconds };
}

export function Countdown({ target }: { target: string | Date }) {
  const ts = useMemo(
    () => (typeof target === "string" ? new Date(target).getTime() : target.getTime()),
    [target],
  );

  const [t, setT] = useState(() => diff(ts));
  const isPast = ts < Date.now();

  useEffect(() => {
    if (isPast) return;

    const id = window.setInterval(() => setT(diff(ts)), 1000);
    return () => window.clearInterval(id);
  }, [ts, isPast]);

  if (isPast) {
    return (
      <div className="rounded-2xl p-6 text-center" style={{ background: "#1F4D3A" }}>
        <p
          className="text-xs font-bold tracking-[0.35em] uppercase"
          style={{ color: "rgba(245,241,232,0.6)" }}
        >
          L'événement a eu lieu
        </p>
        <p className="mt-2 font-serif italic text-2xl" style={{ color: "#F5F1E8" }}>
          Merci pour votre présence
        </p>
      </div>
    );
  }

  const items = [
    { v: t.days, l: "Jours" },
    { v: t.hours, l: "Heures" },
    { v: t.minutes, l: "Min" },
    { v: t.seconds, l: "Sec" },
  ];

  return (
    <div className="rounded-2xl p-6" style={{ background: "#1F4D3A" }}>
      <p
        className="mb-4 text-center text-xs font-bold tracking-[0.35em] uppercase"
        style={{ color: "#C89B3C" }}
      >
        Départ dans
      </p>
      <div className="grid grid-cols-4 gap-2">
        {items.map((i) => (
          <div key={i.l} className="text-center">
            <div className="font-serif text-3xl tabular-nums" style={{ color: "#F5F1E8" }}>
              {String(i.v).padStart(2, "0")}
            </div>
            <div
              className="mt-1 text-xs font-bold tracking-widest uppercase"
              style={{ color: "rgba(200,155,60,0.7)" }}
            >
              {i.l}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
