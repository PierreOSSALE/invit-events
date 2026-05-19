import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  Plus,
  CheckSquare,
  Square,
  Users,
  Ban,
  TicketCheck,
  X,
  Share2,
  Trash2,
} from "lucide-react";

import {
  adminCancelParticipant,
  adminCreateParticipant,
  adminDeleteParticipant,
} from "@/lib/ticket.functions";
import { ticketUrl } from "./helpers";
import { useEvent, useParticipants } from "./hooks";
import type { Participant } from "./types";
import { StatusBadge } from "./StatusBadge";
import { ShareModal } from "./ShareModal";

type FilterKey = "ALL" | "PENDING" | "CONFIRMED" | "CHECKED_IN" | "CANCELLED";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "ALL", label: "Tous" },
  { key: "PENDING", label: "En attente" },
  { key: "CONFIRMED", label: "Confirmés" },
  { key: "CHECKED_IN", label: "Présents" },
  { key: "CANCELLED", label: "Annulés" },
];

interface AddParticipantFormProps {
  eventId: string;
  onAdded: () => void;
  onClose: () => void;
}

function AddParticipantForm({ eventId, onAdded, onClose }: AddParticipantFormProps) {
  const create = useServerFn(adminCreateParticipant);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);

  async function handleAdd() {
    if (!form.name.trim()) return;

    setLoading(true);
    try {
      await create({ data: { eventId, ...form } });
      toast.success("Billet créé et QR généré");
      setForm({ name: "", email: "", phone: "" });
      onAdded();
      onClose();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3 rounded-2xl bg-white p-5 shadow-card">
      <p className="text-xs font-bold tracking-[0.3em] uppercase text-muted-foreground">
        Nouveau participant
      </p>

      <div className="grid gap-3 sm:grid-cols-3">
        <input
          placeholder="Nom complet *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-full border border-border bg-cream px-4 py-2"
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded-full border border-border bg-cream px-4 py-2"
        />
        <input
          placeholder="Téléphone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="rounded-full border border-border bg-cream px-4 py-2"
        />
      </div>

      <button
        onClick={handleAdd}
        disabled={loading || !form.name.trim()}
        className="inline-flex items-center gap-2 rounded-full bg-[#0B3FCB] px-5 py-3 text-sm font-medium text-white disabled:opacity-50"
      >
        {loading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        ) : (
          <TicketCheck className="h-4 w-4" />
        )}
        {loading ? "Génération du QR…" : "Créer le billet"}
      </button>
    </div>
  );
}

function ParticipantCard({
  participant,
  selected,
  onToggle,
  onShare,
  onDelete,
  onCancel,
}: {
  participant: Participant;
  selected: boolean;
  onToggle: () => void;
  onShare: () => void;
  onDelete: () => void;
  onCancel: () => void;
}) {
  const isCancelled = participant.status === "CANCELLED";

  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border-2 bg-white p-4 shadow-card transition-all ${
        selected ? "border-[#0B3FCB]" : "border-transparent"
      } ${isCancelled ? "opacity-60" : ""}`}
    >
      <button onClick={onToggle} className="mt-1 shrink-0">
        {selected ? (
          <CheckSquare className="h-5 w-5 text-[#0B3FCB]" />
        ) : (
          <Square className="h-5 w-5 text-muted-foreground" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{participant.full_name}</p>
        <p className="truncate text-xs text-muted-foreground">{participant.email ?? "—"}</p>
        <p className="text-xs text-muted-foreground">{participant.phone ?? "—"}</p>
        <div className="mt-2">
          <StatusBadge status={participant.status} />
        </div>
      </div>

      <div className="flex flex-col items-end gap-3">
        <div className="flex items-center gap-2">
          {!isCancelled && (
            <button onClick={onShare} title="Envoyer le billet" className="text-[#0B3FCB]">
              <Share2 className="h-5 w-5" />
            </button>
          )}
          {!isCancelled && (
            <button onClick={onCancel} title="Annuler le billet" className="text-amber-500">
              <Ban className="h-5 w-5" />
            </button>
          )}
          <button onClick={onDelete} title="Supprimer" className="text-red-500">
            <Trash2 className="h-5 w-5" />
          </button>
        </div>

        <a
          href={ticketUrl(participant.slug)}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-medium text-[#0B3FCB] hover:underline"
        >
          Voir le billet
        </a>
      </div>
    </div>
  );
}

function ParticipantRow({
  participant,
  selected,
  onToggle,
  onShare,
  onDelete,
  onCancel,
}: {
  participant: Participant;
  selected: boolean;
  onToggle: () => void;
  onShare: () => void;
  onDelete: () => void;
  onCancel: () => void;
}) {
  const isCancelled = participant.status === "CANCELLED";

  return (
    <tr
      className={`${selected ? "bg-[#0B3FCB]/5" : "hover:bg-muted/20"} ${isCancelled ? "opacity-60" : ""}`}
    >
      <td className="p-3">
        <button onClick={onToggle}>
          {selected ? (
            <CheckSquare className="h-5 w-5 text-[#0B3FCB]" />
          ) : (
            <Square className="h-5 w-5 text-muted-foreground" />
          )}
        </button>
      </td>
      <td className="p-3">
        <p className="font-medium">{participant.full_name}</p>
      </td>
      <td className="p-3">
        <p className="text-xs text-muted-foreground">{participant.email ?? "—"}</p>
        <p className="text-xs text-muted-foreground">{participant.phone ?? "—"}</p>
      </td>
      <td className="p-3">
        <StatusBadge status={participant.status} />
      </td>
      <td className="p-3 text-xs text-muted-foreground">
        {participant.confirmed_at
          ? new Date(participant.confirmed_at).toLocaleDateString("fr-FR")
          : "—"}
      </td>
      <td className="p-3 text-xs text-muted-foreground">
        {participant.qr_code ? (
          <span className="text-emerald-600">✓ Généré</span>
        ) : (
          <span className="text-amber-500">En attente</span>
        )}
      </td>
      <td className="p-3 text-right">
        <div className="flex items-center justify-end gap-2">
          {!isCancelled && (
            <button onClick={onShare} title="Envoyer le billet" className="text-[#0B3FCB]">
              <Share2 className="h-4 w-4" />
            </button>
          )}
          {!isCancelled && (
            <button onClick={onCancel} title="Annuler le billet" className="text-amber-500">
              <Ban className="h-4 w-4" />
            </button>
          )}
          <a
            href={ticketUrl(participant.slug)}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-[#0B3FCB] hover:underline"
          >
            Ouvrir
          </a>
          <button onClick={onDelete} title="Supprimer" className="text-red-500">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}

function FloatingBar({
  count,
  onShare,
  onDelete,
  onClear,
}: {
  count: number;
  onShare: () => void;
  onDelete: () => void;
  onClear: () => void;
}) {
  return (
    <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center gap-4 rounded-2xl bg-foreground px-5 py-3 text-background shadow-2xl">
        <Users className="h-4 w-4 opacity-70" />
        <span className="text-sm font-medium">
          {count} participant{count > 1 ? "s" : ""} sélectionné{count > 1 ? "s" : ""}
        </span>
        <div className="h-5 w-px bg-background/20" />
        <button
          onClick={onShare}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B3FCB] px-4 py-1.5 text-sm font-medium text-white hover:opacity-90"
        >
          <Share2 className="h-4 w-4" />
          Envoyer
        </button>
        <button
          onClick={onDelete}
          className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-4 py-1.5 text-sm font-medium text-white hover:opacity-90"
        >
          <Trash2 className="h-4 w-4" />
          Supprimer
        </button>
        <button onClick={onClear} className="opacity-60 hover:opacity-100">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function GuestsTab() {
  const { data, loading, reload } = useParticipants();
  const event = useEvent();

  const del = useServerFn(adminDeleteParticipant);
  const cancel = useServerFn(adminCancelParticipant);

  const [filter, setFilter] = useState<FilterKey>("ALL");
  const [adding, setAdding] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [showShare, setShowShare] = useState(false);

  const filtered = data.filter((p) => (filter === "ALL" ? true : p.status === filter));
  const allSelected = filtered.length > 0 && filtered.every((p) => selected.has(p.id));
  const someSelected = filtered.some((p) => selected.has(p.id));
  const selectedParticipants = data.filter((p) => selected.has(p.id));

  function toggleAll() {
    if (allSelected) {
      setSelected((s) => {
        const next = new Set(s);
        filtered.forEach((p) => next.delete(p.id));
        return next;
      });
      return;
    }

    setSelected((s) => new Set([...s, ...filtered.map((p) => p.id)]));
  }

  function toggleOne(id: string) {
    setSelected((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function openShareFor(id: string) {
    setSelected(new Set([id]));
    setShowShare(true);
  }

  async function remove(id: string) {
    if (!confirm("Supprimer définitivement ce participant ?")) return;
    await del({ data: { id } });
    setSelected((s) => {
      const next = new Set(s);
      next.delete(id);
      return next;
    });
    await reload();
  }

  async function cancelParticipant(id: string) {
    if (!confirm("Annuler ce billet ?")) return;
    try {
      await cancel({ data: { id } });
      toast.success("Billet annulé");
      await reload();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Erreur");
    }
  }

  async function removeSelected() {
    if (selected.size === 0) return;
    if (!confirm(`Supprimer définitivement ${selected.size} participant(s) ?`)) return;

    for (const id of Array.from(selected)) {
      try {
        await del({ data: { id } });
      } catch {
        /* continue */
      }
    }

    setSelected(new Set());
    await reload();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 pb-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-5 py-2 text-xs ${
              filter === f.key ? "bg-[#0B3FCB] text-white" : "bg-white hover:bg-[#0B3FCB]/10"
            }`}
          >
            {f.label}
          </button>
        ))}

        <button
          onClick={() => setAdding((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full bg-[#0B3FCB] px-5 py-2 text-white hover:opacity-95"
        >
          <Plus className="h-4 w-4" />
          Ajouter un participant
        </button>
      </div>

      {adding && event && (
        <AddParticipantForm eventId={event.id} onAdded={reload} onClose={() => setAdding(false)} />
      )}

      <div className="space-y-3 sm:hidden">
        <button
          onClick={toggleAll}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground"
        >
          {allSelected ? (
            <CheckSquare className="h-5 w-5 text-[#0B3FCB]" />
          ) : (
            <Square className="h-5 w-5" />
          )}
          {allSelected ? "Tout désélectionner" : "Tout sélectionner"}
        </button>

        {loading ? (
          <p className="p-6 text-center text-muted-foreground">Chargement…</p>
        ) : filtered.length === 0 ? (
          <p className="p-6 text-center text-muted-foreground">Aucun participant</p>
        ) : (
          filtered.map((p) => (
            <ParticipantCard
              key={p.id}
              participant={p}
              selected={selected.has(p.id)}
              onToggle={() => toggleOne(p.id)}
              onShare={() => openShareFor(p.id)}
              onDelete={() => remove(p.id)}
              onCancel={() => cancelParticipant(p.id)}
            />
          ))
        )}
      </div>

      <div className="hidden overflow-hidden rounded-2xl bg-white shadow-card sm:block">
        <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
          <button
            onClick={toggleAll}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            {allSelected ? (
              <CheckSquare className="h-5 w-5 text-[#0B3FCB]" />
            ) : someSelected ? (
              <div className="flex h-5 w-5 items-center justify-center rounded border-2 border-[#0B3FCB]">
                <div className="h-2 w-2 rounded-sm bg-[#0B3FCB]" />
              </div>
            ) : (
              <Square className="h-5 w-5" />
            )}
            <span className="text-xs uppercase tracking-[0.2em]">
              {someSelected ? `${selected.size} sélectionné(s)` : "Tout sélectionner"}
            </span>
          </button>

          {someSelected && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowShare(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B3FCB] px-4 py-2 text-sm text-white"
              >
                <Share2 className="h-4 w-4" />
                Envoyer ({selected.size})
              </button>
              <button
                onClick={removeSelected}
                className="inline-flex items-center gap-2 rounded-full bg-red-500 px-4 py-2 text-sm text-white"
              >
                <Trash2 className="h-4 w-4" />
                Supprimer ({selected.size})
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <tr>
                <th className="w-10 p-3" />
                <th className="p-3">Participant</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Statut</th>
                <th className="p-3">Billet émis le</th>
                <th className="p-3">QR code</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="p-8 text-center text-muted-foreground" colSpan={7}>
                    Chargement…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td className="p-8 text-center text-muted-foreground" colSpan={7}>
                    Aucun participant
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <ParticipantRow
                    key={p.id}
                    participant={p}
                    selected={selected.has(p.id)}
                    onToggle={() => toggleOne(p.id)}
                    onShare={() => openShareFor(p.id)}
                    onDelete={() => remove(p.id)}
                    onCancel={() => cancelParticipant(p.id)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {someSelected && !showShare && (
        <FloatingBar
          count={selected.size}
          onShare={() => setShowShare(true)}
          onDelete={removeSelected}
          onClear={() => setSelected(new Set())}
        />
      )}

      {showShare && selectedParticipants.length > 0 && (
        <ShareModal guests={selectedParticipants} onClose={() => setShowShare(false)} />
      )}
    </div>
  );
}
