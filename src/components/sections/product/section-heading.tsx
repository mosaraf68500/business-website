import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

interface ProductSectionHeadingProps {
  /** Small uppercase pill above the title, e.g. "Modules". */
  badge: string;
  /** Plain part of the title. */
  title: string;
  /** Accent-coloured part rendered after `title`. */
  highlight: string;
  description: string;
  className?: string;
  descriptionClassName?: string;
}

/** Centered "pill + heading + description" block used by the product pages. */
export function ProductSectionHeading({
  badge,
  title,
  highlight,
  description,
  className,
  descriptionClassName,
}: ProductSectionHeadingProps) {
  return (
    <Reveal className={cn("text-center mb-14", className)}>
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
        {badge}
      </span>
      <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
        {title} <span className="text-accent">{highlight}</span>
      </h2>
      <p className={cn("text-muted-foreground max-w-2xl mx-auto", descriptionClassName)}>{description}</p>
    </Reveal>
  );
}
