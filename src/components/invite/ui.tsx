// src/components/invite/ui.tsx
import type { ReactNode } from "react";

export function TicketIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <rect x="4" y="8" width="56" height="16" rx="3" />
      <circle cx="4" cy="16" r="3" fill="currentColor" stroke="none" />
      <circle cx="60" cy="16" r="3" fill="currentColor" stroke="none" />
      <line x1="20" y1="16" x2="44" y2="16" strokeDasharray="2 2" strokeWidth="1" />
    </svg>
  );
}

export function GoldDivider() {
  return (
    <div className="my-6 flex items-center justify-center gap-3">
      <span className="h-px w-16 bg-[#C89B3C]/60" />
      <svg width="10" height="10" viewBox="0 0 10 10" className="text-[#C89B3C]">
        <circle cx="5" cy="5" r="2" fill="currentColor" />
      </svg>
      <span className="h-px w-16 bg-[#C89B3C]/60" />
    </div>
  );
}

export function PaperPlane({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </svg>
  );
}

export function DetailRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-white/30 bg-white/90 p-5 backdrop-blur-sm md:p-10">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F4D3A] text-white">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-[#C89B3C]">{label}</p>
        <p className="mt-1 font-serif text-lg text-[#1F4D3A]">{value}</p>
      </div>
    </div>
  );
}
