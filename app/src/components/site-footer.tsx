import { Link } from "react-router-dom";
import { Instagram, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { Img } from "@/components/marketing/img";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { img } from "@/lib/content";
import { SITE, telLink, whatsappLink } from "@/lib/site";

const BACKDROP = [
  { src: img("photo-1551632811-561732d1e306", 700, 900), alt: "" },
  { src: img("photo-1504280390367-361c6d9f38f4", 700, 900), alt: "" },
  { src: img("photo-1470770841072-f978cf4d019e", 700, 900), alt: "" },
];

const COLUMNS = [
  {
    title: "Book",
    links: [
      { label: "Upcoming trips", to: "/trips" },
      { label: "Plan a private trip", to: "/book" },
      { label: "Book a guide", to: "/book?service=guides" },
    ],
  },
  {
    title: "TerraMove",
    links: [
      { label: "What we do", to: "/services" },
      { label: "Gallery", to: "/gallery" },
      { label: "Leave feedback", to: "/feedback" },
      { label: "About us", to: "/about" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden text-white/70">
      <div className="absolute inset-0 grid grid-cols-3">
        {BACKDROP.map((item) => (
          <Img key={item.src} src={item.src} alt={item.alt} className="h-full w-full" />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-forest/85 via-forest/90 to-forest/95" />

      <div className="container relative py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <Logo className="h-20" tone="light" />
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              Group trips, hikes, camping, lake trips, certified guides and affordable stays
              across Rwanda. Planned in Kigali by people who love getting out of it.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/75 transition-colors hover:text-gold">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              Talk to us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={whatsappLink("Hi TerraMove! I have a question about a trip.")!} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-white/75 hover:text-gold">
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={telLink} className="inline-flex items-center gap-2.5 text-white/75 hover:text-gold">
                  <Phone className="h-4 w-4" />
                  Call {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.whatsappCommunity} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-white/75 hover:text-gold">
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp community
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-white/75 hover:text-gold">
                  <Instagram className="h-4 w-4" />
                  @terramovetours
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2.5 text-white/75 hover:text-gold">
                  <Mail className="h-4 w-4" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/45">
          <p>© {new Date().getFullYear()} TerraMove Tours · Kigali, Rwanda</p>
        </div>
      </div>
    </footer>
  );
}
