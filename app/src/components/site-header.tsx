import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Instagram, Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { NAV_ITEMS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  /** When true the header floats transparent over a dark hero until scrolled. */
  overHero?: boolean;
  /** Scroll container the header should watch (mobile scrolls an inner div). */
  scrollRef?: React.RefObject<HTMLElement>;
}

export function SiteHeader({ overHero = false, scrollRef }: SiteHeaderProps) {
  const bp = useBreakpoint();
  // Five links + logo text + Book button only fit from desktop width; tablets get the menu.
  const isMobile = bp !== "desktop";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);

  // Hero pages fade from transparent to glass once the hero scrolls by;
  // other pages are always glass.
  useEffect(() => {
    if (!overHero) {
      setScrolled(true);
      return;
    }
    const target: HTMLElement | Window = scrollRef?.current ?? window;
    const readScroll = () =>
      scrollRef?.current ? scrollRef.current.scrollTop : window.scrollY;
    const onScroll = () => setScrolled(readScroll() > 24);
    onScroll();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [overHero, scrollRef]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={cn(
        "z-50 w-full transition-[background-color,box-shadow] duration-300",
        overHero ? "fixed inset-x-0 top-0" : "sticky top-0",
        solid
          ? "border-b border-white/15 bg-cream/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.25)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to="/" aria-label="TerraMove home" className="shrink-0">
          <Logo className="h-12 md:h-16" tone={solid ? "dark" : "light"} />
        </Link>

        {!isMobile && (
          <nav className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors lg:px-4",
                    isActive
                      ? "bg-brand-soft text-brand"
                      : solid
                        ? "text-ink/70 hover:text-ink"
                        : "text-white/85 hover:text-white"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-1.5 md:gap-2">
          <Button asChild variant="primary" size="sm">
            <Link to="/book">Book a trip</Link>
          </Button>
          {isMobile && (
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                solid ? "text-ink hover:bg-ink/5" : "text-white hover:bg-white/10"
              )}
            >
              <Menu className="h-6 w-6" />
            </button>
          )}
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen} label="Navigation menu">
        <div className="flex h-full flex-col px-6 pb-8 pt-7">
          <Link to="/">
            <Logo className="h-14" />
          </Link>
          <nav className="mt-8 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    isActive ? "bg-brand-soft text-brand" : "text-ink/80 hover:bg-ink/5"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Button asChild variant="primary" size="lg">
              <Link to="/book">Book or request a trip</Link>
            </Button>
            <div className="flex gap-3">
              <Button asChild variant="outline" size="lg" className="flex-1">
                <a href={SITE.whatsappCommunity} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="h-5 w-5" />
                  Community
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="flex-1">
                <a href={SITE.instagram} target="_blank" rel="noreferrer">
                  <Instagram className="h-5 w-5" />
                  Instagram
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Sheet>
    </header>
  );
}
