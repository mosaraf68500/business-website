import type { LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

export interface ProductFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface ProductFeatureGridProps {
  items: ProductFeature[];
  /** Grid column classes, e.g. "sm:grid-cols-2 lg:grid-cols-4". */
  columns: string;
  /**
   * "elevated": larger icon tile, lifts with a shadow on hover (modules / use cases).
   * "outlined": smaller icon tile, border highlight on hover (why-us / features).
   */
  variant: "elevated" | "outlined";
  /** Per-card stagger in seconds. */
  stagger: number;
}

const variants = {
  elevated: {
    card: "hover:shadow-xl hover:shadow-accent/5 transition-all hover:-translate-y-1",
    tile: "w-12 h-12",
    iconSize: 22,
  },
  outlined: {
    card: "hover:border-accent/20 transition-all",
    tile: "w-11 h-11",
    iconSize: 20,
  },
} as const;

/** Icon + title + description cards used across the product pages. */
export function ProductFeatureGrid({ items, columns, variant, stagger }: ProductFeatureGridProps) {
  const styles = variants[variant];

  return (
    <div className={cn("grid gap-6", columns)}>
      {items.map(({ icon: Icon, title, desc }, i) => (
        <MotionDiv
          key={title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * stagger }}
          className={cn("group p-6 rounded-2xl border border-border bg-card", styles.card)}
        >
          <div
            className={cn(
              "rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors",
              styles.tile,
            )}
          >
            <Icon size={styles.iconSize} className="text-accent group-hover:text-accent-foreground transition-colors" />
          </div>
          <h3 className="font-heading font-bold text-base mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
        </MotionDiv>
      ))}
    </div>
  );
}
