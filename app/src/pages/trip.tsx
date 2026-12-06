import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Footprints,
  MapPin,
  Backpack,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Section } from "@/components/marketing/section";
import { Img } from "@/components/marketing/img";
import { RequestSent } from "@/components/marketing/request-sent";
import { tripWhatsappMessage } from "@/components/marketing/trip-card";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, Honeypot, Select, Textarea } from "@/components/ui/field";
import {
  TRIP_TYPE_LABEL,
  formatRwf,
  formatTripDates,
  spotsLeft,
  upcomingTrips,
  type Trip,
} from "@/lib/trips";
import { SITE, whatsappLink } from "@/lib/site";
import { formValues, submitForm } from "@/lib/submit";
import { useTrips } from "@/lib/trips-store";
import { usePageMeta } from "@/lib/page-meta";
import NotFoundPage from "@/pages/not-found";

export default function TripPage() {
  const { id } = useParams();
  const { trips, status } = useTrips();
  const trip = trips.find((t) => t.id === id);
  usePageMeta(
    trip
      ? {
          title: trip.title,
          description: `${formatTripDates(trip)} · ${trip.location}. ${trip.summary}`.slice(0, 300),
          image: trip.image,
        }
      : { title: "Page not found", noindex: status !== "loading" }
  );
  if (!trip) {
    if (status === "loading") {
      return (
        <AppShell>
          <Section tone="cream" className="section-y">
            <p className="text-center text-ink/60" role="status">Loading trip…</p>
          </Section>
        </AppShell>
      );
    }
    return <NotFoundPage />;
  }

  const left = spotsLeft(trip);
  const bookable = upcomingTrips(trips).some((t) => t.id === trip.id);

  return (
    <AppShell>
      <Section tone="cream" padded={false} className="pb-28 pt-8 md:pt-10 lg:pb-24">
        <Link
          to="/trips"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          All trips
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          {/* Left: everything someone needs to decide. */}
          <div>
            <div className="overflow-hidden rounded-2xl">
              <Img src={trip.image} alt="" loading="eager" className="aspect-[16/9] w-full" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant="brand" size="md">{TRIP_TYPE_LABEL[trip.type]}</Badge>
              <Badge variant="light" size="md" className="border border-ink/10">
                {trip.level}
              </Badge>
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
              {trip.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">{trip.summary}</p>

            <dl className="mt-8 grid gap-4 rounded-2xl bg-white p-6 shadow-card sm:grid-cols-2">
              <Fact Icon={CalendarDays} label="When" value={formatTripDates(trip)} />
              <Fact Icon={MapPin} label="Where" value={trip.location} />
              <Fact Icon={Footprints} label="Meeting point" value={trip.meetingPoint} />
              <Fact
                Icon={Users}
                label="Group size"
                value={`${trip.capacity} people max · ${left === 0 ? "full" : `${left} spots left`}`}
              />
            </dl>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <List title="What's included" Icon={Check} items={trip.included} />
              <List title="What to bring" Icon={Backpack} items={trip.bring} />
            </div>
          </div>

          {/* Right: the booking box, sticky on desktop so it's always in reach. */}
          <aside id="book" className="scroll-mt-20 lg:sticky lg:top-28 lg:self-start">
            {bookable ? (
              <BookingBox trip={trip} />
            ) : (
              <div className="rounded-2xl bg-white p-6 shadow-card md:p-7">
                <h2 className="font-display text-xl font-bold text-ink">This one's already happened</h2>
                <p className="mt-2 text-ink/60">
                  Sorry you missed it. We run trips like this regularly, so have
                  a look at what's coming up.
                </p>
                <Button asChild variant="primary" size="lg" className="mt-5 w-full">
                  <Link to="/trips">See upcoming trips</Link>
                </Button>
              </div>
            )}
          </aside>
        </div>
      </Section>

      {/* Phones: the form sits below the details, so keep a way to it in reach. */}
      {bookable && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-ink/10 bg-white/95 px-5 py-3 backdrop-blur lg:hidden">
          <div>
            <p className="font-display text-lg font-bold leading-tight text-ink">
              {formatRwf(trip.priceRwf)}
            </p>
            <p className="text-xs text-ink/55">
              {left === 0 ? "Fully booked" : `${left} spots left`}
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() =>
              document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {left === 0 ? "Join waitlist" : "Reserve"}
          </Button>
        </div>
      )}
    </AppShell>
  );
}

function BookingBox({ trip }: { trip: Trip }) {
  const left = spotsLeft(trip);
  const full = left === 0;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [name, setName] = useState("");
  const [seats, setSeats] = useState(1);

  if (status === "sent") {
    return (
      <RequestSent
        name={name}
        title={full ? "You're on the waitlist." : "Your spot is on hold."}
        body={
          full
            ? `If someone drops out we'll message you on WhatsApp straight away.`
            : `We'll message you on WhatsApp ${SITE.replyTime} to confirm and share how to pay. Your spot is locked in once payment is made.`
        }
        whatsappMessage={`Hi TerraMove! I just reserved ${seats} spot(s) on ${trip.title} (${formatTripDates(trip)}). My name is ${name}.`}
      />
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = formValues(e.currentTarget);
    setStatus("sending");
    try {
      await submitForm("trip-booking", {
        ...data,
        trip: `${trip.title} (${formatTripDates(trip)})`,
        waitlist: full ? "yes" : "no",
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const maxSeats = full ? 6 : Math.min(left, 10);
  const wa = whatsappLink(tripWhatsappMessage(trip));

  return (
    <form
      onSubmit={onSubmit}
      name="trip-booking"
      className="rounded-2xl bg-white p-6 shadow-card md:p-7"
    >
      <Honeypot />
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-display text-3xl font-bold text-ink">{formatRwf(trip.priceRwf)}</p>
        <p className="text-sm text-ink/55">per person</p>
      </div>
      <p className={full ? "mt-1 text-sm font-semibold text-ink/55" : "mt-1 text-sm font-semibold text-emerald-700"}>
        {full ? "This trip is full. Join the waitlist." : `${left} of ${trip.capacity} spots left`}
      </p>

      <div className="mt-6 space-y-4">
        <Field label="Your name" htmlFor="b-name">
          <Input
            id="b-name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>
        <Field
          label="WhatsApp number"
          htmlFor="b-phone"
          hint="This is how we'll confirm your spot."
        >
          <Input
            id="b-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+250 7XX XXX XXX"
          />
        </Field>
        <Field label="Email" htmlFor="b-email" optional>
          <Input id="b-email" name="email" type="email" autoComplete="email" />
        </Field>
        <Field label="How many people?" htmlFor="b-seats">
          <Select
            id="b-seats"
            name="seats"
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
          >
            {Array.from({ length: maxSeats }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "person" : "people"}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Anything we should know?" htmlFor="b-notes" optional>
          <Textarea
            id="b-notes"
            name="notes"
            rows={3}
            placeholder="Dietary needs, health conditions, anything else…"
          />
        </Field>
      </div>

      {!full && (
        <div className="mt-5 flex items-center justify-between border-t border-ink/5 pt-4 text-sm">
          <span className="text-ink/60">Total</span>
          <span className="font-semibold text-ink">{formatRwf(trip.priceRwf * seats)}</span>
        </div>
      )}

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          That didn't go through. Please try again, or message us in the{" "}
          <a href={SITE.whatsappCommunity} className="font-semibold underline">
            WhatsApp group
          </a>
          .
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="mt-5 w-full"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : full ? "Join the waitlist" : "Reserve my spot"}
      </Button>
      <p className="mt-3 text-center text-xs text-ink/50">
        Nothing to pay yet. We'll confirm with you first.
      </p>
      {wa && (
        <div className="mt-5 border-t border-ink/5 pt-5 text-center">
          <p className="text-sm text-ink/60">Rather text than fill in a form?</p>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-[filter] hover:brightness-95"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Book on WhatsApp
          </a>
        </div>
      )}
    </form>
  );
}

function Fact({
  Icon,
  label,
  value,
}: {
  Icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-ink/45">{label}</dt>
        <dd className="mt-0.5 font-medium text-ink">{value}</dd>
      </div>
    </div>
  );
}

function List({
  title,
  Icon,
  items,
}: {
  title: string;
  Icon: typeof MapPin;
  items: string[];
}) {
  return (
    <div>
      <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-ink/75">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
