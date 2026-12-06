import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Instagram, MessageSquareHeart, Star } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { Img } from "@/components/marketing/img";
import { Lightbox } from "@/components/marketing/lightbox";
import { Button } from "@/components/ui/button";
import { ALBUMS, REVIEWS, albumById } from "@/lib/gallery";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/page-meta";

export default function GalleryPage() {
  usePageMeta({
    title: "Gallery",
    description: "Photos from real TerraMove trips: gorilla trekking in Volcanoes, Lake Kivu, the Twin Lakes, mountain hikes and Kigali city tours.",
    image: "/gallery/volcanoes-gorilla-trekking/02.webp",
  });
  const [params, setParams] = useSearchParams();
  const active = albumById(params.get("album"));
  const [open, setOpen] = useState<number | null>(null);

  // Flatten to one list so the viewer can step across albums under "All".
  const photos = useMemo(
    () =>
      (active ? [active] : ALBUMS).flatMap((a) =>
        a.photos.map((p) => ({ ...p, album: a.when ? `${a.title} · ${a.when}` : a.title }))
      ),
    [active]
  );

  const setAlbum = (id: string | null) =>
    setParams(id ? { album: id } : {}, { replace: true });

  return (
    <AppShell>
      <PageHero
        eyebrow="Gallery"
        title="Where we've been."
        accent="Where you could be next."
        description="Photos from our past trips, taken by our guides and the people who came along. Tap any photo to see it full size."
      />

      <Section tone="cream" padded={false} className="pb-16 md:pb-24">
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by trip">
          <Chip active={!active} onClick={() => setAlbum(null)}>
            All trips
          </Chip>
          {ALBUMS.map((a) => (
            <Chip key={a.id} active={active?.id === a.id} onClick={() => setAlbum(a.id)}>
              {a.title}
            </Chip>
          ))}
        </div>

        {active && (
          <p className="mb-6 text-ink/60">
            {[active.location, active.when, `${active.photos.length} photos`].filter(Boolean).join(" · ")}
          </p>
        )}

        {/* Masonry via CSS columns: mixed wide/tall photos pack without gaps. */}
        <div className="columns-2 gap-3 md:columns-3 md:gap-4">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setOpen(i)}
              className="group relative mb-3 block w-full overflow-hidden rounded-xl break-inside-avoid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:mb-4"
            >
              <Img
                src={p.src}
                alt={p.caption}
                className={cn(
                  "w-full transition-transform duration-500 group-hover:scale-105",
                  p.shape === "tall" ? "aspect-[3/4]" : "aspect-[3/2]"
                )}
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 md:text-sm">
                {p.caption}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <a href={SITE.instagram} target="_blank" rel="noreferrer">
              <Instagram className="h-5 w-5" />
              More on Instagram
            </a>
          </Button>
        </div>
      </Section>

      {REVIEWS.length > 0 && (
        <Section tone="white" className="section-y">
          <p className="eyebrow">In their words</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">
            What people said after
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.quote} className="rounded-2xl bg-cream p-6">
                {r.rating && (
                  <div className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }, (_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                )}
                <blockquote className="mt-3 leading-relaxed text-ink/80">"{r.quote}"</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-ink">
                  {r.name}
                  <span className="font-normal text-ink/50">
                    {" "}· {albumById(r.trip)?.title ?? r.trip}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* Feedback prompt + next step. */}
      <Section tone="forest" className="section-y">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <MessageSquareHeart className="h-9 w-9 text-gold" />
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white md:text-4xl">
              Been on a trip with us? Tell us how it went.
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-white/70">
              Two minutes, and it genuinely shapes the next trip. The good, the
              bad, the "please bring more snacks."
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link to={active ? `/feedback?trip=${active.id}` : "/feedback"}>
                Leave feedback
              </Link>
            </Button>
            <Button asChild variant="ghost-light" size="lg">
              <Link to="/trips">See upcoming trips</Link>
            </Button>
          </div>
        </div>
      </Section>

      {open !== null && (
        <Lightbox
          photos={photos}
          index={open}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </AppShell>
  );
}

function Chip({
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
        active ? "bg-brand text-white" : "border border-ink/10 bg-white text-ink/70 hover:text-brand"
      )}
    >
      {children}
    </button>
  );
}
