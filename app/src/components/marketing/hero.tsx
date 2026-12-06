import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { upcomingTrips, formatTripDates } from "@/lib/trips";
import { useTrips } from "@/lib/trips-store";

// Highlight reel cut from our own trip videos (Lake Kivu, Mt Kanyinya, Nyungwe,
// gorillas, Twin Lakes, Kigali). Phones get a portrait cut so nothing is cropped away.
const REEL = {
  wide: { src: "/video/hero-wide.mp4", poster: "/video/hero-wide.webp" },
  tall: { src: "/video/hero-tall.mp4", poster: "/video/hero-tall.webp" },
};

function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

function HeroReel() {
  const reel = useMedia("(orientation: portrait)") ? REEL.tall : REEL.wide;
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");

  if (reduceMotion) {
    return <img src={reel.poster} alt="" className="h-full w-full object-cover" />;
  }
  return (
    <video
      key={reel.src}
      src={reel.src}
      poster={reel.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      className="pointer-events-none h-full w-full object-cover"
    />
  );
}

/**
 * Home hero. Two clear doors: join a trip that's already planned, or ask us
 * to plan one. The next departure sits underneath so there's always a
 * concrete, dated reason to click.
 */
export function Hero() {
  const { trips } = useTrips();
  const next = upcomingTrips(trips).find((t) => t.booked < t.capacity);

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <HeroReel />
        <div className="absolute inset-0 scrim-t" />
        <div className="absolute inset-0 bg-forest/30" />
      </div>

      <div className="container relative flex flex-1 flex-col items-center justify-center pb-20 pt-28 text-center md:pb-28 md:pt-36">
        <p className="eyebrow-gold">TerraMove Tours · Rwanda</p>

        <h1 className="mt-5 max-w-4xl font-display text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl">
          See Rwanda with good company.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          Group hikes, camping, lake trips, guided city tours and affordable stays.
          Join a trip we've already planned, or tell us what you have in mind
          and we'll sort the rest.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
            <Link to="/trips">See upcoming trips</Link>
          </Button>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            <Link to="/book">Plan a private trip</Link>
          </Button>
        </div>

        {next && (
          <Link
            to={`/trips/${next.id}`}
            className="group mt-10 inline-flex max-w-full items-center gap-3 rounded-full border border-white/20 bg-white/10 py-2 pl-3 pr-4 text-left text-sm text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-forest">
              <CalendarDays className="h-4 w-4" />
            </span>
            <span className="min-w-0 truncate">
              <span className="text-white/70">Next up · {formatTripDates(next)}: </span>
              <span className="font-semibold">{next.title}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </section>
  );
}
