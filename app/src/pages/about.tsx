import { Link } from "react-router-dom";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/lib/page-meta";

const HERO_IMG =
  "/gallery/lake-kivu-karongi/02.webp";

const VALUES = [
  {
    title: "Good company first",
    body: "The views are great, but the people make the trip. We keep groups friendly, mixed and welcoming, whether you come with ten friends or on your own.",
  },
  {
    title: "Affordable on purpose",
    body: "Seeing your own country shouldn't be a luxury. We share transport, camp where it makes sense and keep our prices honest.",
  },
  {
    title: "Certified, local guides",
    body: "Our guides are trained, certified and from here. They know the trails, the history and the best place to stop for brochettes.",
  },
  {
    title: "We sort the boring bits",
    body: "Transport, permits, stays, meals. You shouldn't have to spend a week on logistics to enjoy one weekend.",
  },
];

export default function AboutPage() {
  usePageMeta({
    title: "About us",
    description: "TerraMove Tours is a small Kigali team that plans group trips, hikes, camping weekends and city tours in Rwanda, for locals and visitors alike.",
    image: "/gallery/lake-kivu-karongi/02.webp",
  });
  return (
    <AppShell overHero>
      <PageHero
        variant="image"
        image={HERO_IMG}
        eyebrow="About TerraMove"
        title="We think weekends in Rwanda"
        accent="are too good to waste."
        description="TerraMove Tours is a small Kigali team that plans group trips, hikes, camping weekends and city tours, for locals and visitors alike."
      />

      <Section tone="cream" className="section-y">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
              It started with friends asking,{" "}
              <span className="text-brand">"where are we going next?"</span>
            </h2>
            <p className="mt-5 leading-relaxed text-ink/65">
              Rwanda has volcanoes, rainforest, lakes everywhere you look and a capital full of
              stories, all a few hours apart. Most people living here still
              haven't seen half of it, because organising a trip is a hassle.
            </p>
            <p className="mt-4 leading-relaxed text-ink/65">
              So we started organising them. Today we run regular group hikes
              camping in and outside Kigali and trips to lakes all over the country,
              connect visitors with all-purpose certified guides, and
              take care of stays and transport for anyone who asks. Same idea as
              day one: make it easy to go, and make sure it's fun when you get
              there.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="primary" size="lg">
                <Link to="/trips">Join a trip</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/book">Plan something with us</Link>
              </Button>
            </div>
          </div>

          <div className="space-y-6 lg:pt-2">
            {VALUES.map(({ title, body }) => (
              <div key={title} className="border-l-2 border-brand pl-5">
                <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-1 leading-relaxed text-ink/60">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </AppShell>
  );
}
