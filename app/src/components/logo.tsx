import { cn } from "@/lib/utils";

interface LogoProps {
  /** Height of the artwork as a Tailwind class (e.g. "h-14"); width follows. */
  className?: string;
  /** Text colour: "dark" for light backgrounds, "light" for dark ones. */
  tone?: "dark" | "light";
  /** Show the "TerraMove Tours" name and tagline beside the artwork. */
  withText?: boolean;
}

/**
 * TerraMove Tours logo: transparent cut-out of the official artwork
 * (public/logo.webp, 410×360) with the company name and tagline beside it.
 */
export function Logo({ className, tone = "dark", withText = true }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <img
        src="/logo.webp"
        alt={withText ? "" : "TerraMove Tours"}
        aria-hidden={withText || undefined}
        width={410}
        height={360}
        className={cn("h-14 w-auto shrink-0 select-none", className)}
        draggable={false}
      />
      {withText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-lg font-extrabold tracking-tight md:text-xl",
              tone === "light" ? "text-white" : "text-ink"
            )}
          >
            TerraMove <span className="text-brand">Tours</span>
          </span>
          <span
            className={cn(
              "mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] md:text-[11px]",
              tone === "light" ? "text-gold" : "text-ink/60"
            )}
          >
            Move.Explore.Experience
          </span>
        </span>
      )}
    </span>
  );
}
