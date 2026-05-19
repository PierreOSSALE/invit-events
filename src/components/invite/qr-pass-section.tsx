// src/components/invite/qr-pass-section.tsx

import { useEffect, useMemo, useState } from "react";
import { Download } from "lucide-react";
import SlideReveal from "../animations/SlideReveal";

interface Props {
  participantName: string;
  participantSlug: string;
  ticketCode: string;
  qrCode: string | null | undefined;
  isCancelled: boolean;
  eventDate: string;
  eventTitle: string;
}

export function QrPassSection({
  participantName,
  participantSlug,
  ticketCode,
  qrCode,
  isCancelled,
  eventDate,
  eventTitle,
}: Props) {
  const [currentQrCode, setCurrentQrCode] = useState<string | null>(qrCode ?? null);

  const payload = useMemo(
    () =>
      JSON.stringify({
        type: "participant-ticket",
        participantSlug,
        ticketCode,
      }),
    [participantSlug, ticketCode],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    async function generateQr() {
      const QRCode = await import("qrcode");

      const dataUrl = await QRCode.toDataURL(payload, {
        margin: 1,
        width: 600,
        color: {
          dark: "#003700",
          light: "#faf9ee",
        },
      });

      setCurrentQrCode(dataUrl);
    }

    generateQr();
  }, [payload]);

  const downloadName = useMemo(
    () => `qr-${participantName.trim().toLowerCase().replace(/\s+/g, "-")}.png`,
    [participantName],
  );

  return (
    <section className="px-6 py-12">
      <SlideReveal direction="down" distance={50} duration={1.4} delay={0.1}>
        <div className="mx-auto max-w-sm rounded-3xl border border-[#1F4D3A]/10 bg-white p-8 text-center shadow-sm">
          <p className="text-xs font-bold tracking-[0.35em] uppercase text-[#C89B3C]">
            QR personnel
          </p>

          {!isCancelled && currentQrCode ? (
            <>
              <div className="relative mx-auto mt-6 w-fit">
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-br from-sky-200/30 via-transparent to-[#C89B3C]/20" />

                <img
                  src={currentQrCode}
                  alt="QR code d'entrée"
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 h-48 w-48 rounded-2xl bg-[#00661e] p-3"
                />
              </div>

              <p className="mt-3 text-xs text-[#5B3A29]/55">
                Présentez ce QR à l&apos;organisateur lors du scan.
              </p>
            </>
          ) : (
            <div className="mx-auto mt-6 flex h-48 w-48 items-center justify-center rounded-2xl bg-slate-100 px-4 text-sm text-slate-500">
              {isCancelled ? "Ticket annulé" : "QR en cours de génération…"}
            </div>
          )}

          <p className="mt-6 font-serif italic text-2xl text-[#1F4D3A]">{participantName}</p>

          <p className="mt-1 text-sm text-[#5B3A29]/60">{eventTitle}</p>

          <p className="mt-1 text-xs text-[#5B3A29]/50">
            {new Intl.DateTimeFormat("fr-FR", {
              weekday: "short",
              day: "2-digit",
              month: "short",
              year: "numeric",
            }).format(new Date(eventDate))}
          </p>

          {!isCancelled && currentQrCode && (
            <a
              href={currentQrCode}
              download={downloadName}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#1F4D3A]/15 px-5 py-3 text-sm font-bold text-[#1F4D3A] transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Télécharger le QR
            </a>
          )}
        </div>
      </SlideReveal>
    </section>
  );
}
