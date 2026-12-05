import { MotionDiv } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
  className?: string;
}

/** Centered pill label + heading with accent highlight + optional sub-heading. */
export function SectionHeader({ eyebrow, title, highlight, description, className = "mb-14" }: SectionHeaderProps) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("text-center", className)}
    >
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
        {eyebrow}
      </span>
      <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
        {title} <span className="text-accent">{highlight}</span>
      </h2>
      {description && <p className="text-muted-foreground max-w-2xl mx-auto">{description}</p>}
    </MotionDiv>
  );
}
