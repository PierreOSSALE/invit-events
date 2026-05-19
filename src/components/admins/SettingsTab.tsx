// src/components/admins/SettingsTab.tsx

import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { adminUpdateEvent } from "@/lib/ticket.functions";

import { useEvent } from "./hooks";

const DEFAULT_WHATSAPP = `Bonjour *{{name}}* 🎟️

Votre ticket pour *{{event_title}}* est confirmé.

🎫 Ticket : {{ticket_number}}

Accéder à votre ticket :
{{url}}

Présentez ce QR code à l'entrée.

— {{organizer}}`;

const DEFAULT_SMS = `Bonjour {{name}} !

Votre ticket {{ticket_number}} pour {{event_title}} est confirmé.

{{url}}`;

const DEFAULT_EMAIL = `Bonjour {{name}},

Votre ticket pour {{event_title}} est confirmé.

Numéro du ticket : {{ticket_number}}

Accéder à votre ticket :
{{url}}

Présentez ce QR code à l'entrée.

— {{organizer}}`;

interface SettingsForm {
  id: string;
  organizer_name: string;
  title: string;
  start_date: string; // ← was: starts_at
  location_name: string;
  address: string;
  description: string;
  map_url: string;
  whatsapp_template: string;
  sms_template: string;
  email_template: string;
}

interface FieldProps {
  label: string;
  hint?: string;
  value: string;
  type?: string;
  onChange: (v: string) => void;
}

function Field({ label, hint, value, type = "text", onChange }: FieldProps) {
  return (
    <label className="block">
      <span className="label-caps text-muted-foreground">{label}</span>

      {hint && <p className="text-xs text-muted-foreground mb-1">{hint}</p>}

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full bg-white border border-border rounded-xl px-4 py-2"
      />
    </label>
  );
}

export function SettingsTab() {
  const event = useEvent();

  const update = useServerFn(adminUpdateEvent);

  const [form, setForm] = useState<SettingsForm | null>(null);

  useEffect(() => {
    if (!event) return;

    setForm({
      id: event.id,
      organizer_name: event.organizer_name,
      title: event.title,
      start_date: new Date(event.start_date).toISOString().slice(0, 16), // ← was: event.starts_at
      location_name: event.location_name,
      address: event.address,
      description: event.description ?? "",
      map_url: event.map_url ?? "",
      whatsapp_template: event.whatsapp_template || DEFAULT_WHATSAPP,
      sms_template: event.sms_template || DEFAULT_SMS,
      email_template: event.email_template || DEFAULT_EMAIL,
    });
  }, [event]);

  if (!form) {
    return <p className="text-muted-foreground">Chargement...</p>;
  }

  function set<K extends keyof SettingsForm>(key: K, value: SettingsForm[K]) {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  async function save() {
    if (!form) return;

    try {
      await update({
        data: {
          id: form.id,
          organizer_name: form.organizer_name,
          title: form.title,
          start_date: new Date(form.start_date).toISOString(), // ← was: starts_at
          location_name: form.location_name,
          address: form.address,
          map_url: form.map_url,
          description: form.description,
          whatsapp_template: form.whatsapp_template,
          sms_template: form.sms_template,
          email_template: form.email_template,
        },
      });

      toast.success("Événement mis à jour");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Erreur");
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-card p-6 max-w-3xl space-y-4">
      <h2 className="font-serif italic text-2xl">Paramètres de l'événement</h2>

      <div className="grid sm:grid-cols-2 gap-3">
        {/* <Field
          label="Organisateur"
          hint="Nom affiché sur les tickets"
          value={form.organizer_name}
          onChange={(v) => set("organizer_name", v)}
        /> */}

        {/* <Field label="Titre de l'événement" value={form.title} onChange={(v) => set("title", v)} /> */}

        <Field
          label="Date & heure"
          type="datetime-local"
          value={form.start_date} // ← was: form.starts_at
          onChange={(v) => set("start_date", v)} // ← was: "starts_at"
        />

        <Field label="Lieu" value={form.location_name} onChange={(v) => set("location_name", v)} />
      </div>

      <Field label="Adresse" value={form.address} onChange={(v) => set("address", v)} />

      <Field label="Google Maps URL" value={form.map_url} onChange={(v) => set("map_url", v)} />

      <label className="block">
        <span className="label-caps text-muted-foreground">Description de l'événement</span>

        <textarea
          rows={5}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          className="mt-1 w-full bg-white border border-border rounded-xl px-4 py-3"
        />
      </label>

      <div className="border-t border-border pt-5">
        <p className="label-caps text-muted-foreground mb-3">Templates d'envoi</p>

        <p className="text-xs text-muted-foreground mb-4">
          Variables disponibles :<code>{" {{name}} "}</code>
          <code>{" {{url}} "}</code>
          <code>{" {{event_title}} "}</code>
          <code>{" {{organizer}} "}</code>
          <code>{" {{ticket_number}} "}</code>
        </p>

        <label className="block mb-4">
          <span className="label-caps text-muted-foreground">WhatsApp</span>

          <textarea
            rows={7}
            value={form.whatsapp_template}
            onChange={(e) => set("whatsapp_template", e.target.value)}
            className="mt-1 w-full bg-white border border-border rounded-xl px-4 py-3"
          />
        </label>

        <label className="block mb-4">
          <span className="label-caps text-muted-foreground">SMS</span>

          <textarea
            rows={4}
            value={form.sms_template}
            onChange={(e) => set("sms_template", e.target.value)}
            className="mt-1 w-full bg-white border border-border rounded-xl px-4 py-3"
          />
        </label>

        <label className="block">
          <span className="label-caps text-muted-foreground">Email</span>

          <textarea
            rows={7}
            value={form.email_template}
            onChange={(e) => set("email_template", e.target.value)}
            className="mt-1 w-full bg-white border border-border rounded-xl px-4 py-3"
          />
        </label>
      </div>

      <button onClick={save} className="pill pill-primary">
        Enregistrer
      </button>
    </div>
  );
}
