import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";

import { adminGetEvent, adminListParticipants } from "@/lib/ticket.functions";
import { supabase } from "@/integrations/supabase/client";

import type { Event, EventPhoto, Participant } from "./types";
import { STATUS_MAP } from "./helpers";

function normalizeParticipant(input: unknown): Participant {
  const it = input as Record<string, unknown>;

  return {
    id: String(it.id ?? ""),
    created_at: String(it.created_at ?? ""),
    event_id: String(it.event_id ?? ""),
    slug: String(it.slug ?? ""),
    full_name: String(it.full_name ?? ""),
    email: (it.email as string | null) ?? null,
    phone: (it.phone as string | null) ?? null,
    ticket_code: String(it.ticket_code ?? ""),
    ticket_type: (it.ticket_type as string | null) ?? null,
    qr_code: (it.qr_code as string | null) ?? null,
    seat_label: (it.seat_label as string | null) ?? null,
    checked_in_at: (it.checked_in_at as string | null) ?? null,
    confirmed_at: (it.confirmed_at as string | null) ?? null,
    status: STATUS_MAP[String(it.status ?? "")] ?? "PENDING",
    event: (it.event as Event | null) ?? null,
  };
}

export function useParticipants() {
  const list = useServerFn(adminListParticipants);

  const [data, setData] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const d = await list({});
      const arr = Array.isArray(d) ? d : [];
      setData(arr.map(normalizeParticipant));
    } finally {
      setLoading(false);
    }
  }, [list]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return {
    data,
    loading,
    reload,
  };
}

export function useEvent() {
  const get = useServerFn(adminGetEvent);

  const [event, setEvent] = useState<Event | null>(null);

  useEffect(() => {
    let mounted = true;

    get({})
      .then((d) => {
        if (mounted) setEvent((d as Event | null) ?? null);
      })
      .catch(() => {
        if (mounted) setEvent(null);
      });

    return () => {
      mounted = false;
    };
  }, [get]);

  return event;
}

export function useEventPhotos() {
  const event = useEvent();
  const [photos, setPhotos] = useState<EventPhoto[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    if (!event?.id) {
      setPhotos([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("event_photos")
        .select("*")
        .eq("event_id", event.id)
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);
      setPhotos((data ?? []) as EventPhoto[]);
    } finally {
      setLoading(false);
    }
  }, [event?.id]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return {
    event,
    photos,
    loading,
    reload,
  };
}
