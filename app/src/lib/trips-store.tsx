import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SAMPLE_TRIPS, rowToTrip, type Trip, type TripRow } from "@/lib/trips";

type Status = "loading" | "ready" | "error";

interface TripsState {
  /** Published trips (past ones included; use upcomingTrips() to filter). */
  trips: Trip[];
  /** "ready" also while a cached list is shown and a refresh runs in the background. */
  status: Status;
  reload: () => void;
}

const CACHE_KEY = "terramove:trips:v1";

function readCache(): Trip[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Trip[]) : null;
  } catch {
    return null;
  }
}

const TripsContext = createContext<TripsState | null>(null);

/**
 * Loads published trips from Supabase once for the whole site. The last good
 * list is cached in localStorage so returning visitors see trips instantly
 * while a fresh copy loads.
 */
export function TripsProvider({ children }: { children: React.ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>(() =>
    supabase ? (readCache() ?? []) : SAMPLE_TRIPS
  );
  const [status, setStatus] = useState<Status>(() =>
    !supabase || readCache() ? "ready" : "loading"
  );

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("trips")
      .select("*")
      .eq("published", true)
      .order("start_date");
    if (error) {
      console.error("[TerraMove] could not load trips", error);
      setStatus((s) => (s === "ready" ? s : "error"));
      return;
    }
    const fresh = (data as TripRow[]).map(rowToTrip);
    setTrips(fresh);
    setStatus("ready");
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(fresh));
    } catch {
      /* storage full or blocked: fine, just no cache */
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <TripsContext.Provider value={{ trips, status, reload: load }}>
      {children}
    </TripsContext.Provider>
  );
}

export function useTrips(): TripsState {
  const ctx = useContext(TripsContext);
  if (!ctx) throw new Error("useTrips must be used inside <TripsProvider>");
  return ctx;
}
