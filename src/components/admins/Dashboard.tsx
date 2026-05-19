// src/components/admins/Dashboard.tsx

import { useParticipants } from "./hooks";

import CountUp from "@/components/animations/CountUp";
import HoverScale from "@/components/animations/HoverScale";

function Stat({
  label,
  value,
  accent,
  danger,
}: {
  label: string;
  value: number | string;
  accent?: boolean;
  danger?: boolean;
}) {
  const bg = accent
    ? "gradient-gold text-white"
    : danger
      ? "bg-red-50 border border-red-100"
      : "bg-white";

  return (
    <HoverScale>
      <div className={`rounded-2xl shadow-card p-6 ${bg}`}>
        <p
          className={`label-caps ${
            accent ? "opacity-90" : danger ? "text-red-400" : "text-muted-foreground"
          }`}
        >
          {label}
        </p>

        <p className="font-serif text-4xl mt-2">
          {typeof value === "number" ? <CountUp key={value} value={value} /> : value}
        </p>
      </div>
    </HoverScale>
  );
}

export function Dashboard() {
  const { data, loading } = useParticipants();

  const total = data.length;

  const valid = data.filter((p) => p.status === "CONFIRMED").length;

  const used = data.filter((p) => p.status === "CHECKED_IN").length;

  const cancelled = data.filter((p) => p.status === "CANCELLED").length;

  const scanned = data.filter((p) => p.checked_in_at !== null).length;

  const withQr = data.filter((p) => p.qr_code !== null).length;

  const pct = total ? Math.round((valid / total) * 100) : 0;

  if (loading) {
    return <div className="text-center py-12 text-muted-foreground label-caps">Chargement…</div>;
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <Stat label="Tickets émis" value={total} />

      <Stat label="Tickets valides" value={`${valid} (${pct}%)`} accent />

      <Stat label="Tickets utilisés" value={used} />

      <Stat label="QR générés" value={withQr} />

      <Stat label="Annulés" value={cancelled} danger />

      <div className="sm:col-span-2 lg:col-span-5 bg-white rounded-2xl shadow-card p-6">
        <p className="label-caps text-muted-foreground mb-1">Tickets scannés à l'entrée</p>

        <div className="mt-3 h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full gradient-gold transition-all duration-700"
            style={{
              width: `${total ? Math.round((scanned / total) * 100) : 0}%`,
            }}
          />
        </div>

        <p className="text-xs text-muted-foreground mt-2">
          {scanned} participant
          {scanned > 1 ? "s" : ""} déjà entré
          {scanned > 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}
