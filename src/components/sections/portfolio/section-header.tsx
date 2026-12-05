import type { ReactNode } from "react";

import { MotionDiv } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  /** Small pill label above the heading. */
  badge?: string;
  /** Heading text before the highlighted part (include trailing space). */
  title: ReactNode;
  /** Accent-coloured last word(s) of the heading. */
  highlight: string;
  description?: string;
  /** Wrapper classes – controls bottom margin (`mb-10` / `mb-12`). */
  className?: string;
}

/** Centered badge + heading + description block used by portfolio sections. */
export function SectionHeader({ badge, title, highlight, description, className }: SectionHeaderProps) {
  return (
    <MotionDiv
      className={cn("text-center", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
          {badge}
        </span>
      )}
      <h2 className={cn("font-heading text-2xl sm:text-3xl md:text-4xl font-bold", description && "mb-3")}>
        {title}
        <span className="text-accent">{highlight}</span>
      </h2>
      {description && <p className="text-muted-foreground max-w-lg mx-auto">{description}</p>}
    </MotionDiv>
  );
}
