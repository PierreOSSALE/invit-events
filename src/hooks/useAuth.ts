// src/hooks/useAuth.ts
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setLoading(false);
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);
  return { session, loading };
}

export function useIsAdmin() {
  const { session, loading } = useSession();

  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!session) {
      setIsAdmin(false);
      setChecking(false);
      return;
    }

    const userId = session.user.id;

    async function check() {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId);

      console.log("ADMIN CHECK:", { data, error, userId });

      if (error) {
        console.error("SUPABASE ERROR:", error);
        setIsAdmin(false);
      } else {
        setIsAdmin((data ?? []).some((r) => r.role === "admin"));
      }

      setChecking(false);
    }

    check();
  }, [session]);

  return {
    isAdmin,
    loading: loading || checking,
    session,
  };
}
