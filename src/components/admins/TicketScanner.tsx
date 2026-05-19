import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { scanTicket } from "@/lib/ticket.functions";

export function TicketScanner() {
  const scan = useServerFn(scanTicket);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "ticket-scanner",
      {
        fps: 10,
        qrbox: 260,
      },
      false,
    );

    scanner.render(
      async (decodedText) => {
        try {
          const result = await scan({
            data: {
              qrData: decodedText.trim(),
            },
          });

          if (result.valid) {
            toast.success(`Bienvenue ${result.participant.full_name}`);
            return;
          }

          if (result.reason === "already_used") {
            toast.error("Ticket déjà utilisé");
            return;
          }

          if (result.reason === "cancelled") {
            toast.error("Ticket annulé");
            return;
          }

          if (result.reason === "mismatch") {
            toast.error("QR non conforme");
            return;
          }

          toast.error("Ticket invalide");
        } catch {
          toast.error("Erreur scan");
        }
      },
      () => {},
    );

    return () => {
      scanner.clear();
    };
  }, [scan]);

  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <h2 className="mb-4 font-serif text-2xl">Scanner les tickets</h2>
      <div id="ticket-scanner" />
    </div>
  );
}
