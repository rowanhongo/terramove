import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { Img } from "@/components/marketing/img";
import { Badge } from "@/components/ui/badge";
import {
  TRIP_TYPE_LABEL,
  dateChip,
  formatRwf,
  formatTripDates,
  spotsLeft,
  type Trip,
} from "@/lib/trips";
import { cn } from "@/lib/utils";

/** Whole card is one link to the trip page, where booking happens. */
export function TripCard({ trip }: { trip: Trip }) {
  const left = spotsLeft(trip);
  const full = left === 0;
  const chip = dateChip(trip);

  return (
    <Link
      to={`/trips/${trip.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Img
          src={trip.image}
          alt=""
          className={cn(
            "h-full w-full transition-transform duration-500 group-hover:scale-105",
            full && "grayscale-[60%]"
          )}
        />
        <div className="absolute left-3 top-3 flex flex-col items-center rounded-xl bg-white px-3 py-1.5 text-center shadow-card">
          <span className="font-display text-xl font-bold leading-none text-ink">
            {chip.day}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-brand">
            {chip.month}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <Badge variant="dark">{TRIP_TYPE_LABEL[trip.type]}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-medium text-ink/55">{formatTripDates(trip)}</p>
        <h3 className="mt-1 font-display text-xl font-bold leading-snug text-ink">
          {trip.title}
        </h3>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-ink/55">
          <MapPin className="h-3.5 w-3.5 text-brand" />
          {trip.location}
        </p>

        <div className="flex-1" />
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-ink/5 pt-4">
          <div>
            <p className="font-display text-lg font-bold text-ink">
              {formatRwf(trip.priceRwf)}
            </p>
            <p
              className={cn(
                "text-xs font-semibold",
                full ? "text-ink/45" : left <= 5 ? "text-brand" : "text-emerald-700"
              )}
            >
              {full ? "Fully booked" : left <= 5 ? `Only ${left} spots left` : `${left} spots open`}
            </p>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1 text-sm font-semibold",
              full ? "text-ink/55" : "text-brand"
            )}
          >
            {full ? "Join waitlist" : "Reserve"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
