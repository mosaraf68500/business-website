import { MotionDiv } from "@/components/shared/motion";
import type { LogoItem, ServiceHeadingContent } from "@/data/services/types";
import { cn } from "@/lib/utils";

import { ServiceSectionHeading } from "./section-heading";

type LogoCardVariant = "stacked" | "inline" | "compact";

interface ServiceToolsProps {
  heading: ServiceHeadingContent;
  items: LogoItem[];
  /** Columns from `sm` up. */
  columns?: 3 | 4;
  /**
   * - `stacked`: large logo above the name (UI/UX, graphics, software)
   * - `inline`: small logo beside the name (video editing)
   * - `compact`: small logo above the name (digital-marketing platforms)
   */
  variant?: LogoCardVariant;
  muted?: boolean;
}

const smColumns = { 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" } as const;

const cardBase =
  "text-center p-5 rounded-2xl border border-border bg-card hover:border-accent/30 hover:shadow-md transition-all";

const variantStyles: Record<LogoCardVariant, { card: string; image: string }> = {
  stacked: { card: "flex flex-col items-center", image: "w-10 h-10 mb-3" },
  inline: { card: "flex items-center justify-center gap-3", image: "w-7 h-7" },
  compact: { card: "", image: "w-7 h-7 mx-auto mb-2" },
};

/** Grid of tool / technology / platform logos ("Tools We Master", "We Advertise Everywhere", …). */
export function ServiceTools({ heading, items, columns = 4, variant = "stacked", muted = false }: ServiceToolsProps) {
  const styles = variantStyles[variant];

  return (
    <section className={cn("py-16 sm:py-20 lg:py-24", muted && "bg-muted/40")}>
      <div className="container mx-auto">
        <ServiceSectionHeading {...heading} spacing="md" />
        <div className={cn("grid grid-cols-2 gap-5", smColumns[columns])}>
          {items.map((item, i) => (
            <MotionDiv
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={cn(cardBase, styles.card)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.icon} alt="" className={styles.image} />
              <p className="font-heading font-bold text-sm">{item.name}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
