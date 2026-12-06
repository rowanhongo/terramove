import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Star } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, Honeypot, Select, Textarea } from "@/components/ui/field";
import { ALBUMS, albumById } from "@/lib/gallery";
import { formValues, submitForm } from "@/lib/submit";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/page-meta";

const RATING_WORDS = ["", "Not great", "Okay", "Good", "Really good", "Loved it"];

/**
 * Post-trip feedback. Share /feedback?trip=<album-id> in the trip's WhatsApp
 * group afterwards and the trip is preselected.
 */
export default function FeedbackPage() {
  usePageMeta({
    title: "Share your feedback",
    description: "Been on a TerraMove trip? Tell us what you loved and what we can do better.",
  });
  const [params] = useSearchParams();
  const preset = albumById(params.get("trip"));
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [ratingMissing, setRatingMissing] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!rating) {
      setRatingMissing(true);
      return;
    }
    const data = formValues(e.currentTarget);
    setStatus("sending");
    try {
      await submitForm("trip-feedback", {
        ...data,
        trip: albumById(data.trip)?.title ?? data.trip,
        rating: String(rating),
        can_quote: data.can_quote ? "yes" : "no",
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const shown = hover || rating;

  return (
    <AppShell>
      <PageHero
        eyebrow="Trip feedback"
        title="How was it?"
        accent="Be honest, we can take it."
        description="Your feedback goes straight to the team and helps us plan better trips. It takes about two minutes."
      />

      <Section tone="cream" padded={false} className="pb-16 md:pb-24">
        <div className="mx-auto max-w-2xl">
          {status === "sent" ? (
            <div role="status" className="rounded-2xl bg-white p-6 text-center shadow-card md:p-10">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="mt-4 font-display text-2xl font-bold text-ink md:text-3xl">
                Thank you, really.
              </h2>
              <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/65">
                We read every response. If you left your contact and something
                needs fixing, we'll get back to you.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild variant="primary" size="lg">
                  <Link to="/trips">Find your next trip</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/gallery">Back to the gallery</Link>
                </Button>
              </div>
            </div>
          ) : (
            <form
              name="trip-feedback"
              onSubmit={onSubmit}
              className="space-y-6 rounded-2xl bg-white p-6 shadow-card md:p-8"
            >
              <Honeypot />

              <Field label="Which trip were you on?" htmlFor="f-trip">
                <Select id="f-trip" name="trip" required defaultValue={preset?.id ?? ""}>
                  <option value="" disabled>
                    Choose a trip
                  </option>
                  {ALBUMS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.when ? `${a.title} (${a.when})` : a.title}
                    </option>
                  ))}
                  <option value="Another trip">Another trip</option>
                </Select>
              </Field>

              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-ink">
                  Overall, how was it?
                </legend>
                <div className="flex items-center gap-3">
                  <div className="flex" onMouseLeave={() => setHover(0)}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <label
                        key={n}
                        className="cursor-pointer p-1"
                        onMouseEnter={() => setHover(n)}
                      >
                        <input
                          type="radio"
                          name="rating-stars"
                          value={n}
                          checked={rating === n}
                          onChange={() => {
                            setRating(n);
                            setRatingMissing(false);
                          }}
                          className="peer sr-only"
                        />
                        <span className="sr-only">
                          {n} {n === 1 ? "star" : "stars"}
                        </span>
                        <Star
                          aria-hidden="true"
                          className={cn(
                            "h-9 w-9 rounded transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand",
                            n <= shown ? "fill-gold text-gold" : "text-ink/20"
                          )}
                        />
                      </label>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-ink/60" aria-live="polite">
                    {RATING_WORDS[shown]}
                  </span>
                </div>
                {ratingMissing && (
                  <p role="alert" className="mt-1 text-sm text-red-600">
                    Tap a star to rate the trip.
                  </p>
                )}
              </fieldset>

              <Field label="What was the best part?" htmlFor="f-loved">
                <Textarea
                  id="f-loved"
                  name="loved"
                  required
                  rows={3}
                  placeholder="A moment, a person, a view, a meal…"
                />
              </Field>

              <Field label="What could we do better?" htmlFor="f-improve" optional>
                <Textarea
                  id="f-improve"
                  name="improve"
                  rows={3}
                  placeholder="Timing, food, transport, communication, anything."
                />
              </Field>

              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-ink">
                  Would you recommend us to a friend?
                </legend>
                <div className="flex flex-wrap gap-2">
                  {["Definitely", "Maybe", "Not yet"].map((opt) => (
                    <label
                      key={opt}
                      className="cursor-pointer rounded-full border border-ink/10 px-4 py-2 text-sm font-medium text-ink/70 transition-colors has-[:checked]:border-brand has-[:checked]:bg-brand-soft has-[:checked]:text-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand"
                    >
                      <input type="radio" name="recommend" value={opt} className="sr-only" />
                      {opt}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 border-t border-ink/5 pt-6 sm:grid-cols-2">
                <Field label="Your name" htmlFor="f-name" optional>
                  <Input id="f-name" name="name" autoComplete="name" />
                </Field>
                <Field
                  label="Phone or email"
                  htmlFor="f-contact"
                  optional
                  hint="Only if you'd like us to follow up."
                >
                  <Input id="f-contact" name="contact" />
                </Field>
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/75">
                <input
                  type="checkbox"
                  name="can_quote"
                  value="yes"
                  className="mt-0.5 h-4 w-4 accent-[hsl(var(--brand))]"
                />
                You can share what I wrote (with my first name) on the TerraMove
                website and social media.
              </label>

              {status === "error" && (
                <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  That didn't go through. Please try again in a moment.
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send feedback"}
              </Button>
            </form>
          )}
        </div>
      </Section>
    </AppShell>
  );
}
