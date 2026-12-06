import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";
import { useTrips } from "@/lib/trips-store";
import { formatRwf, formatTripDates, rowToTrip, type TripRow } from "@/lib/trips";
import { AdminGate } from "@/pages/admin/admin-layout";
import { cn } from "@/lib/utils";

const today = () => new Date().toISOString().slice(0, 10);

function status(r: TripRow) {
  if (!r.published) return { label: "Draft", variant: "light" as const };
  if ((r.end_date ?? r.start_date) < today()) return { label: "Past", variant: "light" as const };
  return { label: "Live", variant: "brand" as const };
}

function TripList() {
  const { reload: reloadSite } = useTrips();
  const [rows, setRows] = useState<TripRow[] | null>(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("trips")
      .select("*")
      .order("start_date", { ascending: false });
    if (error) setError(error.message);
    else setRows(data as TripRow[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const changeBooked = async (r: TripRow, delta: number) => {
    if (!supabase) return;
    const booked = Math.max(0, r.booked + delta);
    setBusyId(r.id);
    const { error } = await supabase.from("trips").update({ booked }).eq("id", r.id);
    setBusyId(null);
    if (error) return setError(error.message);
    setRows((rs) => rs?.map((x) => (x.id === r.id ? { ...x, booked } : x)) ?? rs);
    reloadSite();
  };

  const remove = async (r: TripRow) => {
    if (!supabase) return;
    if (!window.confirm(`Delete "${r.title}"? This can't be undone.`)) return;
    setBusyId(r.id);
    const { error } = await supabase.from("trips").delete().eq("id", r.id);
    setBusyId(null);
    if (error) return setError(error.message);
    setRows((rs) => rs?.filter((x) => x.id !== r.id) ?? rs);
    reloadSite();
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink">Trips</h1>
          <p className="mt-1 text-sm text-ink/60">
            Live trips show on the website until their last day has passed.
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/trips/new">
            <Plus className="h-4 w-4" />
            Add a trip
          </Link>
        </Button>
      </div>

      {error && (
        <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      )}

      {rows === null ? (
        <p className="mt-10 text-center text-ink/60" role="status">Loading trips…</p>
      ) : rows.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-card">
          <p className="text-ink/70">No trips yet.</p>
          <Button asChild className="mt-4">
            <Link to="/admin/trips/new">Add your first trip</Link>
          </Button>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {rows.map((r) => {
            const s = status(r);
            const trip = rowToTrip(r);
            const full = r.booked >= r.capacity;
            return (
              <li
                key={r.id}
                className={cn(
                  "flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-card sm:flex-row sm:items-center md:p-5",
                  s.label === "Past" && "opacity-60"
                )}
              >
                <img src={r.image} alt="" className="h-20 w-full rounded-xl object-cover sm:w-28" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={s.variant} size="sm" className={s.variant === "light" ? "border border-ink/15" : undefined}>
                      {s.label}
                    </Badge>
                    <span className="text-sm text-ink/60">{formatTripDates(trip)}</span>
                  </div>
                  <p className="mt-1 truncate font-semibold text-ink">{r.title}</p>
                  <p className="text-sm text-ink/60">
                    {r.location} · {formatRwf(r.price_rwf)}
                  </p>
                </div>
                <div className="flex items-center gap-2" aria-label="Spots booked">
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label="One fewer booked"
                    disabled={busyId === r.id || r.booked === 0}
                    onClick={() => changeBooked(r, -1)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className={cn("w-20 text-center text-sm", full ? "font-semibold text-red-600" : "text-ink")}>
                    {r.booked} / {r.capacity}
                    <span className="block text-xs text-ink/50">{full ? "full" : "booked"}</span>
                  </span>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label="One more booked"
                    disabled={busyId === r.id}
                    onClick={() => changeBooked(r, 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/admin/trips/${r.id}`}>
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete ${r.title}`}
                    disabled={busyId === r.id}
                    onClick={() => remove(r)}
                    className="text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function AdminTripsPage() {
  return (
    <AdminGate>
      <TripList />
    </AdminGate>
  );
}
