import { Link, useSearchParams } from "react-router-dom";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { TripCard, TripCardSkeleton } from "@/components/marketing/trip-card";
import { TRIP_TYPE_LABEL, upcomingTrips, type TripType } from "@/lib/trips";
import { useTrips } from "@/lib/trips-store";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/page-meta";

export default function TripsPage() {
  usePageMeta({
    title: "Upcoming trips",
    description: "Join an upcoming TerraMove group trip in Rwanda: sunrise hikes, camping weekends, lake escapes and city tours. See dates, prices and spots left, and book online.",
  });
  const [params, setParams] = useSearchParams();
  const { trips: allTrips, status } = useTrips();
  const all = upcomingTrips(allTrips);
  const active = params.get("type") as TripType | null;

  // Only offer filters for types that actually have trips coming up.
  const types = Array.from(new Set(all.map((t) => t.type)));
  const trips = active ? all.filter((t) => t.type === active) : all;

  const setType = (t: TripType | null) =>
    setParams(t ? { type: t } : {}, { replace: true });

  return (
    <AppShell>
      <PageHero
        eyebrow="Upcoming trips"
        title="Pick a date."
        accent="Bring a friend, or make some."
        description="Every trip below is planned, priced and led by our team. Reserve a spot in a minute and we'll take it from there."
      />

      <Section tone="cream" padded={false} className="pb-16 md:pb-24">
        {types.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter trips">
            <FilterChip active={!active} onClick={() => setType(null)}>
              All trips
            </FilterChip>
            {types.map((t) => (
              <FilterChip key={t} active={active === t} onClick={() => setType(t)}>
                {TRIP_TYPE_LABEL[t]}
              </FilterChip>
            ))}
          </div>
        )}

        {status === "loading" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <TripCardSkeleton />
            <TripCardSkeleton />
            <TripCardSkeleton />
          </div>
        ) : status === "error" ? (
          <p className="rounded-2xl bg-white p-8 text-center text-ink/60 shadow-card">
            We couldn't load the trips just now. Please refresh, or{" "}
            <a href={SITE.whatsappCommunity} className="font-semibold text-brand">
              ask us on WhatsApp
            </a>{" "}
            what's coming up.
          </p>
        ) : trips.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-white p-8 text-center text-ink/60 shadow-card">
            Nothing on the calendar here yet.{" "}
            <a href={SITE.whatsappCommunity} className="font-semibold text-brand">
              Join the WhatsApp community
            </a>{" "}
            to hear when new dates drop.
          </p>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-6 shadow-card sm:flex-row sm:items-center md:p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">
              None of these dates work?
            </h2>
            <p className="mt-1 text-sm text-ink/60">
              We plan private trips for friends, families, schools and teams on
              the dates you choose.
            </p>
          </div>
          <Link
            to="/book?service=group-trips"
            className="inline-flex h-11 shrink-0 items-center rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-pill transition-colors hover:bg-brand-dark"
          >
            Plan a private trip
          </Link>
        </div>
      </Section>
    </AppShell>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
        active
          ? "bg-brand text-white"
          : "border border-ink/10 bg-white text-ink/70 hover:text-brand"
      )}
    >
      {children}
    </button>
  );
}
