import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useIsAdmin } from "@/hooks/useAuth";
import { LogOut, Settings, Ticket, ImagePlus, Users } from "lucide-react";
import { MdOutlineDashboard } from "react-icons/md";
import { FiUsers } from "react-icons/fi";

import { Dashboard } from "@/components/admins/Dashboard";
import { GuestsTab } from "@/components/admins/GuestsTab";
import { SettingsTab } from "@/components/admins/SettingsTab";
import { EventPhotosTab } from "@/components/admins/EventPhotosTab";
import type { AdminTab } from "@/components/admins/types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Gestion de l'événement" },
      {
        name: "description",
        content:
          "Espace organisateur — gérer les billets, les participants, les photos et les paramètres de l'événement.",
      },
    ],
  }),
  component: AdminShell,
});

function AdminShell() {
  const { isAdmin, loading, session } = useIsAdmin();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !session) nav({ to: "/login" });
  }, [loading, session, nav]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    );
  }

  if (!session) return null;
  if (!isAdmin) return <NotAdmin email={session.user.email ?? ""} />;

  return <AdminApp />;
}

function NotAdmin({ email }: { email: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-6 text-center">
      <div className="max-w-md rounded-3xl bg-white p-8 shadow-card">
        <h1 className="font-serif italic text-3xl">Accès non autorisé</h1>
        <p className="mt-3 text-muted-foreground">
          Votre compte ({email}) n'a pas le rôle organisateur.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Demandez à un admin d'ajouter votre <code>user_id</code> dans <code>user_roles</code> avec
          le rôle <code>admin</code>.
        </p>
        <button
          onClick={() => supabase.auth.signOut()}
          className="mt-6 rounded-full border px-5 py-3"
        >
          Se déconnecter
        </button>
      </div>
    </div>
  );
}

const TABS: { k: AdminTab; label: string; icon: ReactNode }[] = [
  { k: "dashboard", label: "Tableau de bord", icon: <MdOutlineDashboard className="text-xl" /> },
  { k: "participants", label: "Participants", icon: <FiUsers className="text-xl" /> },
  { k: "photos", label: "Photos", icon: <ImagePlus className="text-xl" /> },
  { k: "settings", label: "Paramètres", icon: <Settings className="h-4 w-4" /> },
];

function AdminApp() {
  const [tab, setTab] = useState<AdminTab>("dashboard");

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Ticket className="h-6 w-6 text-gold" />
            <span className="font-serif italic text-lg">Espace organisateur</span>
          </div>

          <button
            onClick={() => supabase.auth.signOut()}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </button>
        </div>

        <nav className="mx-auto flex max-w-6xl items-center justify-center gap-1 px-4">
          {TABS.map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={`inline-flex items-center gap-2 border-b-2 px-3 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                tab === t.k
                  ? "border-gold text-gold"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.icon}
              <span className="ml-1 hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {tab === "dashboard" && <Dashboard />}
        {tab === "participants" && <GuestsTab />}
        {tab === "photos" && <EventPhotosTab />}
        {tab === "settings" && <SettingsTab />}
      </main>
    </div>
  );
}
