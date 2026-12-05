import { Link } from "react-router-dom";
import { Section } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

const STEPS = [
  {
    title: "Choose",
    body: "Reserve a spot on an upcoming trip, or send us a request for something private.",
  },
  {
    title: "We get in touch",
    body: `Someone from the team replies ${SITE.replyTime} to confirm the details, the final price and how to pay.`,
  },
  {
    title: "Show up",
    body: "Pay to lock in your place. We handle transport, guides, permits and stays. You just enjoy it.",
  },
];

/** Three-step explainer. No account, no checkout: a real person confirms. */
export function HowItWorks({ cta = true }: { cta?: boolean }) {
  return (
    <Section tone="forest" className="section-y">
      <div className="max-w-2xl">
        <p className="eyebrow-gold">How booking works</p>
        <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          No account, no checkout. Just people.
        </h2>
      </div>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className="border-t border-white/15 pt-5">
            <span className="font-display text-4xl font-bold text-gold">{i + 1}</span>
            <h3 className="mt-3 font-display text-xl font-bold text-white">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-white/70">{step.body}</p>
          </li>
        ))}
      </ol>
      {cta && (
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg">
            <Link to="/trips">Find a trip</Link>
          </Button>
          <Button asChild variant="ghost-light" size="lg">
            <Link to="/book">Send a request</Link>
          </Button>
        </div>
      )}
    </Section>
  );
}
