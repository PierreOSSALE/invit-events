import type { Event, Participant, ShareChannel, TicketStatus } from "./types";

const ROUTE_BASE = "/invite";

function getAppOrigin() {
  if (typeof window !== "undefined") return window.location.origin;
  const env = typeof process !== "undefined" ? process.env.PUBLIC_APP_URL : undefined;
  return env?.replace(/\/+$/, "") ?? "";
}

export function ticketUrl(slug: string): string {
  const origin = getAppOrigin();
  const path = `${ROUTE_BASE}/${slug}`;
  return origin ? `${origin}${path}` : path;
}

export function buildTicketPayload(participant: Participant, event?: Event | null) {
  return JSON.stringify({
    type: "participant-ticket",
    participantId: participant.id,
    participantSlug: participant.slug,
    ticketCode: participant.ticket_code,
    eventId: event?.id ?? participant.event_id,
  });
}

export function buildMessage(
  participant: Participant,
  channel: ShareChannel,
  event?: Event | null,
): string {
  const url = ticketUrl(participant.slug);

  const organizer = event?.organizer_name ?? "l'organisateur";
  const title = event?.title ?? "l'événement";

  const replace = (template: string) =>
    template
      .replace(/\{\{\s*name\s*\}\}/g, participant.full_name)
      .replace(/\{\{\s*full_name\s*\}\}/g, participant.full_name)
      .replace(/\{\{\s*url\s*\}\}/g, url)
      .replace(/\{\{\s*event_title\s*\}\}/g, title)
      .replace(/\{\{\s*organizer\s*\}\}/g, organizer)
      .replace(/\{\{\s*ticket_number\s*\}\}/g, participant.ticket_code)
      .replace(/\{\{\s*ticket_code\s*\}\}/g, participant.ticket_code)
      .replace(/\{\{\s*seat_label\s*\}\}/g, participant.seat_label ?? "");

  const template =
    (channel === "whatsapp" && event?.whatsapp_template) ||
    (channel === "sms" && event?.sms_template) ||
    (channel === "email" && event?.email_template) ||
    "";

  if (template) return replace(template);

  return `Bonjour ${participant.full_name} 🎟️

Votre ticket pour "${title}" est confirmé.

Ticket : ${participant.ticket_code}

Accéder à votre ticket :
${url}

Présentez ce QR code à l'entrée.

— ${organizer}`;
}

export const STATUS_MAP: Record<string, TicketStatus> = {
  CONFIRMED: "CONFIRMED",
  CANCELLED: "CANCELLED",
  CHECKED_IN: "CHECKED_IN",
  PENDING: "PENDING",

  VALID: "CONFIRMED",
  USED: "CHECKED_IN",
  CONFIRME: "CONFIRMED",
  CONFIRMEE: "CONFIRMED",
  ANNULE: "CANCELLED",
  ANNULEE: "CANCELLED",
};
