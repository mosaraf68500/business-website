import type { ReactNode } from "react";

import { MotionDiv } from "@/components/shared/motion";
import type { ServiceHeadingContent } from "@/data/services/types";
import { cn } from "@/lib/utils";

/** Accent eyebrow pill shared by every service-page section heading. */
export function ServiceEyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
      {children}
    </span>
  );
}

interface ServiceSectionHeadingProps extends ServiceHeadingContent {
  /** Bottom spacing – `mb-14` for card grids, `mb-10` above logo grids/tabs. */
  spacing?: "md" | "lg";
}

/** Centered, scroll-revealed section heading used on all service pages. */
export function ServiceSectionHeading({
  badge,
  title,
  highlight,
  description,
  spacing = "lg",
}: ServiceSectionHeadingProps) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("text-center", spacing === "lg" ? "mb-14" : "mb-10")}
    >
      <ServiceEyebrow>{badge}</ServiceEyebrow>
      <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
        {title} <span className="text-accent">{highlight}</span>
      </h2>
      {description && <p className="text-muted-foreground max-w-2xl mx-auto">{description}</p>}
    </MotionDiv>
  );
}
