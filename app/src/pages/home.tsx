import { Link } from "react-router-dom";
import { ArrowRight, Check, Instagram } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Hero } from "@/components/marketing/hero";
import { TripCard, TripCardSkeleton } from "@/components/marketing/trip-card";
import { Img } from "@/components/marketing/img";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { upcomingTrips } from "@/lib/trips";
import { useTrips } from "@/lib/trips-store";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { ALBUMS } from "@/lib/gallery";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/page-meta";

// First photo of each album (plus one extra) for the home page strip.
const highlights = ALBUMS.flatMap((a, ai) =>
  a.photos.slice(0, ai === 0 ? 2 : 1).map((p) => ({ ...p, albumId: a.id, albumTitle: a.title }))
).slice(0, 5);

export default function HomePage() {
  usePageMeta({});
  const { trips: allTrips, status } = useTrips();
  const trips = upcomingTrips(allTrips).slice(0, 3);

  return (
    <AppShell overHero>
      <Hero />

      {/* 1. Concrete, dated trips first: the fastest path to a booking. */}
      <Section tone="cream" className="section-y">
        <SectionHeading
          eyebrow="Coming up"
          title="Trips you can join"
          accent="right now"
          description="Pick a date, reserve your spot, and we'll message you with everything you need to know."
          action={{ label: "See all trips", to: "/trips" }}
        />
        {status === "loading" ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <TripCardSkeleton />
            <TripCardSkeleton />
            <TripCardSkeleton />
          </div>
        ) : trips.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-2xl bg-white p-8 text-center text-ink/60 shadow-card">
            We're putting the next trips together.{" "}
            <a href={SITE.whatsappCommunity} className="font-semibold text-brand">
              Join the WhatsApp community
            </a>{" "}
            to hear first.
          </p>
        )}
      </Section>

      {/* 2. The three services, each with its own request button. */}
      <Section tone="white" className="section-y">
        <SectionHeading
          eyebrow="What we do"
          title="Don't see your date?"
          accent="We'll plan it."
          description="Here's what we can organise for you, your friends or your team."
          action={{ label: "More about our services", to: "/services" }}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-ink/5 bg-cream"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <Img src={s.image} alt="" className="h-full w-full" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.short}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink/75">
                  {s.examples.slice(0, 3).map((ex) => (
                    <li key={ex} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {ex}
                    </li>
                  ))}
                </ul>
                <div className="flex-1" />
                <Link
                  to={`/book?service=${s.id}`}
                  className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark"
                >
                  {s.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 3. Take the mystery out of booking. */}
      <HowItWorks />

      {/* 4. Proof it happens: real moments from past trips. */}
      <Section tone="white" className="section-y">
        <SectionHeading
          eyebrow="From past trips"
          title="This could be"
          accent="your weekend"
          description="A few moments from trips we've already run."
          action={{ label: "Open the gallery", to: "/gallery" }}
        />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {highlights.map((p, i) => (
            <Link
              key={p.src}
              to={`/gallery?album=${p.albumId}`}
              className={cn(
                "group relative overflow-hidden rounded-xl",
                i === 0 && "col-span-2 row-span-2"
              )}
            >
              <Img
                src={p.src}
                alt={p.caption}
                className="aspect-square h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs font-semibold text-white md:text-sm">
                {p.albumTitle}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink/60">
          Been on one of these?{" "}
          <Link to="/feedback" className="font-semibold text-brand hover:text-brand-dark">
            Tell us how it went
          </Link>
          .
        </p>
      </Section>

      {/* 5. Soft option for people who aren't ready to book yet. */}
      <Section tone="cream" className="section-y">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Not ready to book?</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
            Join the community and hear about new trips first.
          </h2>
          <p className="mt-4 text-ink/60">
            We post new dates, photos from past trips and the odd last-minute
            spot in our WhatsApp group and on Instagram.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="primary" size="lg">
              <a href={SITE.whatsappCommunity} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="h-5 w-5" />
                Join on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={SITE.instagram} target="_blank" rel="noreferrer">
                <Instagram className="h-5 w-5" />
                Follow on Instagram
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </AppShell>
  );
}
