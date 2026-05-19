import type { Participant } from "./types";

const COLORS: Record<Participant["status"], string> = {
  PENDING: "bg-amber-100 text-amber-700",
  CONFIRMED: "bg-emerald-100 text-emerald-700",
  CHECKED_IN: "bg-blue-100 text-blue-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const LABELS: Record<Participant["status"], string> = {
  PENDING: "EN ATTENTE",
  CONFIRMED: "CONFIRMÉ",
  CHECKED_IN: "ENTRÉE VALIDÉE",
  CANCELLED: "ANNULÉ",
};

interface StatusBadgeProps {
  status: Participant["status"];
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${
        COLORS[status] ?? "bg-muted text-muted-foreground"
      }`}
    >
      {LABELS[status] ?? status}
    </span>
  );
}
