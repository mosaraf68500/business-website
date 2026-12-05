/**
 * Brand gradient palette cycled by index when a project / team member has no
 * explicit `color` (the original site's `es()` helper).
 */
export const FALLBACK_GRADIENTS = [
  "from-primary/80 to-primary/40",
  "from-primary to-primary/60",
  "from-primary/90 to-accent/50",
  "from-accent/80 to-primary/40",
  "from-primary/70 to-primary/30",
  "from-accent to-primary/50",
  "from-primary/60 to-accent/30",
  "from-primary to-accent/70",
  "from-accent/90 to-accent/40",
  "from-primary/80 to-accent/60",
  "from-accent/70 to-primary/30",
  "from-primary/50 to-accent/80",
] as const;

/** Returns `color` when set (and not "auto"), otherwise a palette entry by position. */
export function resolveGradient(color: string | undefined, index: number): string {
  if (color && color.trim() && color !== "auto") return color;
  return FALLBACK_GRADIENTS[index % FALLBACK_GRADIENTS.length];
}
