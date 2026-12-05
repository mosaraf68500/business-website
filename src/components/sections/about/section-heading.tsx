import type { ReactNode } from "react";

import { MotionDiv } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
}

/**
 * Centered eyebrow + heading (+ optional description) used by the About page
 * sections. The `mb-4` on the heading only applies when a description follows,
 * matching the original markup.
 */
export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <MotionDiv
      className={cn("text-center mb-12 sm:mb-14", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <span className="text-xs sm:text-sm font-semibold text-accent uppercase tracking-widest mb-3 block">
        {eyebrow}
      </span>
      <h2 className={cn("font-heading text-2xl sm:text-3xl lg:text-4xl font-bold", description && "mb-4")}>{title}</h2>
      {description && <p className="text-muted-foreground max-w-xl mx-auto">{description}</p>}
    </MotionDiv>
  );
}
