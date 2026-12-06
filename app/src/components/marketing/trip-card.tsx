import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { Img } from "@/components/marketing/img";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Badge } from "@/components/ui/badge";
import {
  TRIP_TYPE_LABEL,
  dateChip,
  formatRwf,
  formatTripDates,
  spotsLeft,
  type Trip,
} from "@/lib/trips";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Grey placeholder shown while trips load. */
export function TripCardSkeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col overflow-hidden rounded-2xl bg-white shadow-card" aria-hidden="true">
      <div className="aspect-[16/10] bg-ink/10" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-3/4 rounded bg-ink/10" />
        <div className="h-4 w-1/2 rounded bg-ink/10" />
        <div className="h-4 w-2/3 rounded bg-ink/10" />
      </div>
    </div>
  );
}

/** Prefilled WhatsApp message for booking one specific trip. */
export function tripWhatsappMessage(trip: Trip) {
  return spotsLeft(trip) === 0
    ? `Hi TerraMove! ${trip.title} (${formatTripDates(trip)}) looks full. Can you add me to the waitlist?`
    : `Hi TerraMove! I'd like to book a spot on ${trip.title} (${formatTripDates(trip)}).`;
}

/**
 * Trip card. The whole card opens the trip page. On devices that can hover,
 * hovering reveals "Book now" and "WhatsApp" over the photo; on touch
 * devices (no hover) the same two buttons sit at the bottom of the card.
 */
export function TripCard({ trip }: { trip: Trip }) {
  const left = spotsLeft(trip);
  const full = left === 0;
  const chip = dateChip(trip);
  const href = `/trips/${trip.id}`;
  const wa = whatsappLink(tripWhatsappMessage(trip));
  const bookLabel = full ? "Join waitlist" : "Book now";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-within:ring-2 focus-within:ring-brand">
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

        {/* Hover actions (hover-capable devices only). Sits above the card's
            stretched link so these two buttons win the click. */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden flex-col items-center justify-center gap-3 bg-forest/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:hover)]:flex">
          <Link
            to={href}
            className="pointer-events-auto inline-flex h-11 w-[220px] items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-pill transition-colors hover:bg-brand-dark"
          >
            {bookLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto inline-flex h-11 w-[220px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-[filter] hover:brightness-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Text us on WhatsApp
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-medium text-ink/55">{formatTripDates(trip)}</p>
        <h3 className="mt-1 font-display text-xl font-bold leading-snug text-ink">
          {/* Stretched link: makes the whole card clickable without nesting links. */}
          <Link
            to={href}
            className="outline-none after:absolute after:inset-0 after:z-10 after:content-['']"
          >
            {trip.title}
          </Link>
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
              "hidden items-center gap-1 text-sm font-semibold [@media(hover:hover)]:inline-flex",
              full ? "text-ink/55" : "text-brand"
            )}
          >
            {full ? "Join waitlist" : "Reserve"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>

        {/* Touch devices: no hover, so the two actions are always visible. */}
        <div className="relative z-20 mt-4 grid grid-cols-2 gap-2 [@media(hover:hover)]:hidden">
          <Link
            to={href}
            className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-4 text-sm font-semibold text-white"
          >
            {bookLabel}
          </Link>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
