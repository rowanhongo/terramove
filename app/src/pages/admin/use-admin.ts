import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export interface AdminState {
  loading: boolean;
  session: Session | null;
  /** Signed in AND listed in the `admins` table. */
  isAdmin: boolean;
  /** Arrived from a "reset password" email: show the set-new-password form. */
  recovery: boolean;
  clearRecovery: () => void;
}

/** Tracks the Supabase login and whether that user is an admin. */
export function useAdmin(): AdminState {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [recovery, setRecovery] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    const client = supabase;
    let cancelled = false;

    const check = async (s: Session | null) => {
      setSession(s);
      if (!s) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }
      const { data } = await client
        .from("admins")
        .select("user_id")
        .eq("user_id", s.user.id)
        .maybeSingle();
      if (!cancelled) {
        setIsAdmin(Boolean(data));
        setLoading(false);
      }
    };

    client.auth.getSession().then(({ data }) => check(data.session));
    const { data: sub } = client.auth.onAuthStateChange((event, s) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
      // Defer so we don't call Supabase inside its own auth callback.
      setTimeout(() => check(s), 0);
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  return { loading, session, isAdmin, recovery, clearRecovery: () => setRecovery(false) };
}
