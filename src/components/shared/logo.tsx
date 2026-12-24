import { cn } from "@/lib/utils";

interface LogoProps {
  /** "default" for light backgrounds (navbar), "light" for dark backgrounds (footer). */
  variant?: "default" | "light";
  className?: string;
}

/**
 * MS Web Solution wordmark: orange "MS" badge + "Web Solution" text.
 * Rendered as text so it uses the site's Poppins font and stays crisp at any size.
 */
export function Logo({ variant = "default", className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)} aria-label="MS Web Solution">
      <span
        aria-hidden
        className="inline-flex items-center justify-center rounded-lg bg-[#F7931E] px-2 py-0.5 font-heading text-lg sm:text-xl lg:text-2xl font-extrabold leading-tight tracking-tight text-white shadow-md shadow-[#F7931E]/30 -rotate-3"
      >
        MS
      </span>
      <span
        aria-hidden
        className={cn(
          "font-heading font-bold leading-none tracking-tight text-base sm:text-lg lg:text-xl",
          variant === "light" ? "text-white" : "text-foreground",
        )}
      >
        Web <span className={variant === "light" ? "text-white/80" : "text-accent"}>Solution</span>
      </span>
    </span>
  );
}
