// src/lib/ticket.functions.ts

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import QRCode from "qrcode";
import { nanoid } from "nanoid";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const slugSchema = z
  .string()
  .min(1)
  .max(120)
  .regex(/^[a-zA-Z0-9_-]+$/);

function buildTicketUrl(slug: string) {
  const appUrl = process.env.PUBLIC_APP_URL?.replace(/\/+$/, "");
  return appUrl ? `${appUrl}/ticket/${slug}` : `/ticket/${slug}`;
}

function buildQrPayload(params: {
  participantId: string;
  participantSlug: string;
  ticketCode: string;
  eventId: string;
}) {
  return JSON.stringify({
    type: "participant-ticket",
    participantId: params.participantId,
    participantSlug: params.participantSlug,
    ticketCode: params.ticketCode,
    eventId: params.eventId,
  });
}

async function generateQrCode(params: {
  participantSlug: string;
  participantId: string;
  ticketCode: string;
  eventId: string;
}): Promise<string> {
  const { data: existing } = await supabaseAdmin
    .from("participants")
    .select("qr_code")
    .eq("id", params.participantId)
    .maybeSingle();

  if (existing?.qr_code) {
    return existing.qr_code;
  }

  const payload = buildQrPayload({
    participantId: params.participantId,
    participantSlug: params.participantSlug,
    ticketCode: params.ticketCode,
    eventId: params.eventId,
  });

  const png = await QRCode.toBuffer(payload, {
    margin: 1,
    width: 600,
    color: { dark: "#0B3FCB", light: "#F8FBFF" },
  });

  const path = `tickets/${params.participantId}.png`;

  const { error: uploadError } = await supabaseAdmin.storage
    .from("events")
    .upload(path, png, { contentType: "image/png", upsert: true });

  if (uploadError) throw new Error(uploadError.message);

  const { data: publicUrl } = supabaseAdmin.storage.from("events").getPublicUrl(path);

  await supabaseAdmin
    .from("participants")
    .update({ qr_code: publicUrl.publicUrl })
    .eq("id", params.participantId);

  return publicUrl.publicUrl;
}

function parseScanInput(input: {
  qrData?: string;
  slug?: string;
  ticketCode?: string;
  participantId?: string;
  eventId?: string;
}) {
  let slug = input.slug?.trim() || "";
  let ticketCode = input.ticketCode?.trim() || "";
  let participantId = input.participantId?.trim() || "";
  let eventId = input.eventId?.trim() || "";

  const raw = input.qrData?.trim();

  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;

      slug =
        (parsed.participantSlug as string | undefined)?.trim() ||
        (parsed.slug as string | undefined)?.trim() ||
        slug;

      ticketCode =
        (parsed.ticketCode as string | undefined)?.trim() ||
        (parsed.ticket_code as string | undefined)?.trim() ||
        ticketCode;

      participantId =
        (parsed.participantId as string | undefined)?.trim() ||
        (parsed.participant_id as string | undefined)?.trim() ||
        participantId;

      eventId =
        (parsed.eventId as string | undefined)?.trim() ||
        (parsed.event_id as string | undefined)?.trim() ||
        eventId;
    } catch {
      if (!slug) slug = raw;
    }
  }

  if (!slug) {
    throw new Error("QR code invalide");
  }

  return { slug, ticketCode, participantId, eventId };
}

// ─────────────────────────────────────────────
// PUBLIC — TICKET PAGE
// ─────────────────────────────────────────────

export const getTicket = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => ({
    slug: slugSchema.parse(d.slug),
  }))
  .handler(async ({ data }) => {
    const { data: participant, error } = await supabaseAdmin
      .from("participants")
      .select(`*, event:events(*)`)
      .eq("slug", data.slug)
      .maybeSingle();

    if (error) throw new Error(error.message);
    if (!participant) throw new Error("Ticket introuvable");

    const { data: photos } = await supabaseAdmin
      .from("event_photos")
      .select("*")
      .eq("event_id", participant.event_id)
      .eq("is_visible", true)
      .order("created_at", { ascending: false });

    return { participant, photos: photos ?? [] };
  });

// ─────────────────────────────────────────────
// ADMIN — PARTICIPANTS
// ─────────────────────────────────────────────

export const adminListParticipants = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabaseAdmin
    .from("participants")
    .select(`*, event:events(*)`)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data;
});

export const adminCreateParticipant = createServerFn({ method: "POST" })
  .inputValidator(
    (d: {
      eventId: string;
      name: string;
      email?: string;
      phone?: string;
      ticketType?: string;
      seatLabel?: string;
    }) =>
      z
        .object({
          eventId: z.string().uuid(),
          name: z.string().trim().min(1).max(120),
          email: z.string().email().optional().or(z.literal("")),
          phone: z.string().optional().or(z.literal("")),
          ticketType: z.string().trim().max(80).optional().or(z.literal("")),
          seatLabel: z.string().trim().max(80).optional().or(z.literal("")),
        })
        .parse(d),
  )
  .handler(async ({ data }) => {
    const ticketNumber = `EV-${nanoid(8).toUpperCase()}`;
    const nameSlug = data.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const slug = `${nameSlug || "participant"}-${nanoid(8)}`;
    const now = new Date().toISOString();

    const { data: participant, error } = await supabaseAdmin
      .from("participants")
      .insert({
        event_id: data.eventId,
        full_name: data.name,
        email: data.email || null,
        phone: data.phone || null,
        slug,
        ticket_code: ticketNumber,
        ticket_type: data.ticketType || null,
        seat_label: data.seatLabel || null,
        status: "CONFIRMED",
        confirmed_at: now,
        checked_in_at: null,
        qr_code: null,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    try {
      await generateQrCode({
        participantSlug: participant.slug,
        participantId: participant.id,
        ticketCode: participant.ticket_code,
        eventId: participant.event_id,
      });
    } catch (e) {
      console.error(e);
    }

    return participant;
  });

export const adminCancelParticipant = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    const { error } = await supabaseAdmin
      .from("participants")
      .update({ status: "CANCELLED" })
      .eq("id", data.id);

    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const adminDeleteParticipant = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    const { error } = await supabaseAdmin.from("participants").delete().eq("id", data.id);

    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ─────────────────────────────────────────────
// QR SCAN
// ─────────────────────────────────────────────

export const scanTicket = createServerFn({ method: "POST" })
  .inputValidator(
    (d: {
      qrData?: string;
      slug?: string;
      ticketCode?: string;
      participantId?: string;
      eventId?: string;
      scannedBy?: string;
    }) =>
      z
        .object({
          qrData: z.string().trim().min(1).optional(),
          slug: z.string().trim().min(1).optional(),
          ticketCode: z.string().trim().min(1).optional(),
          participantId: z.string().uuid().optional(),
          eventId: z.string().uuid().optional(),
          scannedBy: z.string().trim().min(1).optional(),
        })
        .refine((v) => Boolean(v.qrData || v.slug), {
          message: "QR code invalide",
        })
        .parse(d),
  )
  .handler(async ({ data }) => {
    const parsed = parseScanInput(data);

    const { data: participant, error } = await supabaseAdmin
      .from("participants")
      .select("*")
      .eq("slug", parsed.slug)
      .maybeSingle();

    if (error || !participant) throw new Error("Ticket introuvable");

    if (parsed.ticketCode && parsed.ticketCode !== participant.ticket_code) {
      return { valid: false, reason: "mismatch", participant };
    }

    if (parsed.participantId && parsed.participantId !== participant.id) {
      return { valid: false, reason: "mismatch", participant };
    }

    if (parsed.eventId && parsed.eventId !== participant.event_id) {
      return { valid: false, reason: "mismatch", participant };
    }

    if (participant.status === "CANCELLED") {
      return { valid: false, reason: "cancelled", participant };
    }

    if (participant.status === "CHECKED_IN") {
      return { valid: false, reason: "already_used", participant };
    }

    const now = new Date().toISOString();

    const { error: updateError } = await supabaseAdmin
      .from("participants")
      .update({
        status: "CHECKED_IN",
        checked_in_at: now,
      })
      .eq("id", participant.id);

    if (updateError) throw new Error(updateError.message);

    const { error: scanError } = await supabaseAdmin.from("participant_scans").insert({
      participant_id: participant.id,
      scanned_at: now,
      scanned_by: data.scannedBy ?? null,
    });

    if (scanError) throw new Error(scanError.message);

    return { valid: true, participant };
  });

// ─────────────────────────────────────────────
// ADMIN — EVENT
// ─────────────────────────────────────────────

export const adminGetEvent = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabaseAdmin.from("events").select("*").limit(1).maybeSingle();

  if (error) throw new Error(error.message);
  return data;
});

export const adminUpdateEvent = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        id: z.string().uuid(),
        organizer_name: z.string().min(1).max(120),
        title: z.string().min(1).max(200),
        location_name: z.string().min(1).max(200),
        address: z.string().min(1).max(300),
        description: z.string().nullable().optional(),
        start_date: z.string().min(1),
        map_url: z.string().url().optional().or(z.literal("")).nullable(),
        whatsapp_template: z.string().nullable().optional(),
        sms_template: z.string().nullable().optional(),
        email_template: z.string().nullable().optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const { id, ...rest } = data;

    const { error } = await supabaseAdmin
      .from("events")
      .update({
        ...rest,
        map_url: rest.map_url || null,
        description: rest.description ?? null,
        whatsapp_template: rest.whatsapp_template ?? null,
        sms_template: rest.sms_template ?? null,
        email_template: rest.email_template ?? null,
      })
      .eq("id", id);

    if (error) throw new Error(error.message);
    return { ok: true };
  });
