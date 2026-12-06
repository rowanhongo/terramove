import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CalendarDays, Clock, Instagram, Mail, Phone } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { RequestSent } from "@/components/marketing/request-sent";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, Honeypot, Select, Textarea } from "@/components/ui/field";
import { SERVICES, serviceById, type ServiceId } from "@/lib/services";
import { SITE, telLink, whatsappLink } from "@/lib/site";
import { formValues, submitForm } from "@/lib/submit";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/page-meta";

type Choice = ServiceId | "other";

const CHOICES: { id: Choice; label: string }[] = [
  ...SERVICES.map((s) => ({ id: s.id, label: s.title })),
  { id: "other", label: "Something else" },
];

const PLACEHOLDER: Record<Choice, string> = {
  "group-trips":
    "e.g. A camping weekend for 12 friends from university, somewhere with a lake.",
  guides: "e.g. A half-day Kigali tour for my parents who are visiting, with lunch.",
  stays:
    "e.g. A guesthouse in Musanze for 3 nights, plus transport from the airport.",
  other: "Tell us what you have in mind and we'll see what we can do.",
};

export default function BookPage() {
  usePageMeta({
    title: "Plan a trip",
    description: "Ask TerraMove Tours to plan your trip in Rwanda: private group trips, guided city tours or stays. Send a request or message us on WhatsApp and we reply within 24 hours.",
  });
  const [params] = useSearchParams();
  const initial = (serviceById(params.get("service"))?.id ?? "group-trips") as Choice;
  const [choice, setChoice] = useState<Choice>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [name, setName] = useState("");
  const chosenLabel = CHOICES.find((c) => c.id === choice)!.label;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = formValues(e.currentTarget);
    setStatus("sending");
    try {
      await submitForm("trip-request", { ...data, service: chosenLabel });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AppShell>
      <PageHero
        eyebrow="Plan a trip"
        title="Tell us what you're after."
        accent="We'll do the planning."
        description="Fill this in and we'll reply with a plan and a price. It's free to ask and you're not committing to anything."
      />

      <Section tone="cream" padded={false} className="pb-16 md:pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          {status === "sent" ? (
            <RequestSent
              name={name}
              title="We've got your request."
              body={`Someone from the team will reply on WhatsApp ${SITE.replyTime} with ideas and a price.`}
              whatsappMessage={`Hi TerraMove! I just sent a request for ${chosenLabel}. My name is ${name}.`}
            />
          ) : (
            <form
              name="trip-request"
              onSubmit={onSubmit}
              className="rounded-2xl bg-white p-6 shadow-card md:p-8"
            >
              <Honeypot />

              <fieldset>
                <legend className="text-sm font-semibold text-ink">
                  What can we help with?
                </legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {CHOICES.map((c) => (
                    <label
                      key={c.id}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
                        choice === c.id
                          ? "border-brand bg-brand-soft text-ink"
                          : "border-ink/10 text-ink/70 hover:border-ink/25"
                      )}
                    >
                      <input
                        type="radio"
                        name="service-choice"
                        value={c.id}
                        checked={choice === c.id}
                        onChange={() => setChoice(c.id)}
                        className="accent-[hsl(var(--brand))]"
                      />
                      {c.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="When?" htmlFor="r-date" hint="Roughly is fine.">
                  <Input id="r-date" name="date" type="date" />
                </Field>
                <Field label="How many people?" htmlFor="r-size">
                  <Select id="r-size" name="group_size" defaultValue="2">
                    {["1", "2", "3–5", "6–10", "11–20", "20+"].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>

              <Field label="Tell us a bit more" htmlFor="r-details" className="mt-4">
                <Textarea
                  id="r-details"
                  name="details"
                  required
                  rows={4}
                  placeholder={PLACEHOLDER[choice]}
                />
              </Field>

              <Field label="Budget per person" htmlFor="r-budget" optional className="mt-4">
                <Input id="r-budget" name="budget" placeholder="e.g. RWF 50,000" />
              </Field>

              <div className="mt-6 grid gap-4 border-t border-ink/5 pt-6 sm:grid-cols-2">
                <Field label="Your name" htmlFor="r-name">
                  <Input
                    id="r-name"
                    name="name"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </Field>
                <Field label="WhatsApp number" htmlFor="r-phone">
                  <Input
                    id="r-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+250 7XX XXX XXX"
                  />
                </Field>
                <Field label="Email" htmlFor="r-email" optional className="sm:col-span-2">
                  <Input id="r-email" name="email" type="email" autoComplete="email" />
                </Field>
              </div>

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
                className="mt-6 w-full sm:w-auto"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send my request"}
              </Button>
            </form>
          )}

          <ContactPanel />
        </div>
      </Section>
    </AppShell>
  );
}

/** Side panel: reassurance plus every other way to reach the team. */
function ContactPanel() {
  const wa = whatsappLink("Hi TerraMove! I'd like to plan a trip.");
  return (
    <aside className="space-y-6 lg:pt-2">
      <div className="rounded-2xl bg-forest p-6 text-white">
        <h2 className="font-display text-xl font-bold">What happens next</h2>
        <ul className="mt-4 space-y-3 text-sm text-white/75">
          <li className="flex gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            We reply {SITE.replyTime}, usually on WhatsApp.
          </li>
          <li className="flex gap-3">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            You get a plan and a clear price. Change anything you like.
          </li>
          <li className="flex gap-3">
            <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            Nothing is booked until you say yes.
          </li>
        </ul>
        <p className="mt-5 border-t border-white/10 pt-4 text-sm text-white/60">
          Just want to join a group trip?{" "}
          <Link to="/trips" className="font-semibold text-gold hover:text-white">
            See what's coming up
          </Link>
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-card">
        <h2 className="font-display text-lg font-bold text-ink">Rather just talk?</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {wa && (
            <ContactLink href={wa} Icon={WhatsAppIcon}>
              WhatsApp us on {SITE.phoneDisplay}
            </ContactLink>
          )}
          <ContactLink href={telLink} Icon={Phone}>
            Call {SITE.phoneDisplay}
          </ContactLink>
          <ContactLink href={SITE.whatsappCommunity} Icon={WhatsAppIcon}>
            Ask in our WhatsApp community
          </ContactLink>
          <ContactLink href={SITE.instagram} Icon={Instagram}>
            DM us on Instagram
          </ContactLink>
          <ContactLink href={`mailto:${SITE.email}`} Icon={Mail}>
            {SITE.email}
          </ContactLink>
        </ul>
      </div>
    </aside>
  );
}

function ContactLink({
  href,
  Icon,
  children,
}: {
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="inline-flex items-center gap-3 font-medium text-ink/80 hover:text-brand"
      >
        <Icon className="h-4 w-4 text-brand" />
        {children}
      </a>
    </li>
  );
}
