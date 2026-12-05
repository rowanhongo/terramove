import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { SITE, whatsappLink } from "@/lib/site";

interface RequestSentProps {
  name: string;
  title: string;
  body: string;
  /** Prefilled WhatsApp message, used only if a business number is set. */
  whatsappMessage: string;
}

/** Shown in place of a form after it's submitted. Says exactly what happens next. */
export function RequestSent({ name, title, body, whatsappMessage }: RequestSentProps) {
  const wa = whatsappLink(whatsappMessage);
  const firstName = name.split(" ")[0];

  return (
    <div role="status" className="rounded-2xl bg-white p-6 text-center shadow-card md:p-10">
      <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
      <h2 className="mt-4 font-display text-2xl font-bold text-ink md:text-3xl">
        {firstName ? `Thanks, ${firstName}. ` : ""}
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/65">{body}</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {wa && (
          <Button asChild variant="primary" size="lg">
            <a href={wa} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="h-5 w-5" />
              Message us on WhatsApp
            </a>
          </Button>
        )}
        <Button asChild variant={wa ? "outline" : "primary"} size="lg">
          <a href={SITE.whatsappCommunity} target="_blank" rel="noreferrer">
            Join the community group
          </a>
        </Button>
        <Button asChild variant="ghost" size="lg">
          <Link to="/trips">Browse more trips</Link>
        </Button>
      </div>
    </div>
  );
}
