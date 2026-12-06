import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { Img } from "@/components/marketing/img";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/page-meta";

const FAQ = [
  {
    q: "Do I need to be fit or experienced?",
    a: "Most of our trips are made for normal people, not athletes. Every trip shows a level (Easy, Moderate or Challenging). If you're unsure, ask us and we'll be honest.",
  },
  {
    q: "Can I come on my own?",
    a: "Yes, and lots of people do. Group trips are a good way to meet people, and we make sure nobody's left out.",
  },
  {
    q: "How do I pay?",
    a: "When we confirm your spot or your plan, we'll send the payment options. Your place is held once payment is in.",
  },
  {
    q: "What if I need to cancel?",
    a: "It depends on the trip, since some costs like park permits can't be refunded. We'll tell you the cancellation terms before you pay, so there are no surprises.",
  },
];

export default function ServicesPage() {
  usePageMeta({
    title: "What we do",
    description: "Group trips and hikes, certified guides and Kigali city tours, and affordable stays across Rwanda. Tell us what you need and we plan the rest.",
    image: "/services/group-trips.webp",
  });
  return (
    <AppShell>
      <PageHero
        eyebrow="What we do"
        title="Three ways we can help."
        accent="Pick one, or mix them."
        description="Join a group trip, book a certified guide, or let us handle the stays and transport. Lots of people end up doing all three."
      />

      <Section tone="cream" padded={false} className="pb-16 md:pb-24">
        <div className="space-y-12 md:space-y-16">
          {SERVICES.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className={cn("overflow-hidden rounded-2xl", i % 2 === 1 && "lg:order-2")}>
                <Img src={s.image} alt="" className="aspect-[4/3] w-full" />
              </div>
              <div>
                <p className="eyebrow">0{i + 1}</p>
                <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-4 leading-relaxed text-ink/65">{s.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {s.examples.map((ex) => (
                    <li key={ex} className="flex gap-2.5 text-ink/80">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      {ex}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-ink/55">
                  <span className="font-semibold text-ink/75">Good for:</span> {s.goodFor}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button asChild variant="primary" size="lg">
                    <Link to={`/book?service=${s.id}`}>{s.cta}</Link>
                  </Button>
                  {s.id === "group-trips" && (
                    <Button asChild variant="outline" size="lg">
                      <Link to="/trips">See upcoming trips</Link>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <HowItWorks />

      <Section tone="cream" className="section-y">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
            Questions people ask us
          </h2>
          <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  {q}
                  <span className="text-xl leading-none text-brand transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink/65">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-ink/60">
            Something else on your mind?{" "}
            <Link to="/book" className="font-semibold text-brand hover:text-brand-dark">
              Ask us directly
            </Link>
            .
          </p>
        </div>
      </Section>
    </AppShell>
  );
}
