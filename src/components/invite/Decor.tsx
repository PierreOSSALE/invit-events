// src/components/invite/Decor.tsx

export function GoldRings({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <circle cx="22" cy="16" r="11" />
      <circle cx="42" cy="16" r="11" />
    </svg>
  );
}

export function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-6">
      <span className="divider-gold" />
      <svg width="28" height="28" viewBox="0 0 10 10" className="text-gold">
        <circle cx="5" cy="5" r="2" fill="currentColor" />
      </svg>
      <span className="divider-gold" />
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

/** Icône décorative billet */
export function TicketDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M2 9a1 1 0 0 1 1-1h1a2 2 0 0 0 0-4H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1a2 2 0 0 0 0 4h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V9Z" />
      <line x1="9" y1="2" x2="9" y2="22" strokeDasharray="2 3" />
    </svg>
  );
}
