import { MotionDiv } from "@/components/shared/motion";
import type { IconCardItem, ServiceHeadingContent } from "@/data/services/types";
import { cn } from "@/lib/utils";

import { ServiceSectionHeading } from "./section-heading";

interface ServiceOfferingsProps {
  heading: ServiceHeadingContent;
  items: IconCardItem[];
  /** Columns at `lg` – 4 on web development, 3 elsewhere. */
  columns?: 3 | 4;
  /** Per-card reveal delay step in seconds. */
  stagger?: number;
  muted?: boolean;
}

const lgColumns = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" } as const;

/** "What We Offer/Build/Create" grid of icon cards with hover lift. */
export function ServiceOfferings({
  heading,
  items,
  columns = 3,
  stagger = 0.08,
  muted = false,
}: ServiceOfferingsProps) {
  return (
    <section className={cn("py-16 sm:py-20 lg:py-24", muted && "bg-muted/40")}>
      <div className="container mx-auto">
        <ServiceSectionHeading {...heading} />
        <div className={cn("grid sm:grid-cols-2 gap-6", lgColumns[columns])}>
          {items.map((item, i) => (
            <MotionDiv
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * stagger }}
              className="group p-6 rounded-2xl border border-border bg-card hover:shadow-xl hover:shadow-accent/5 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <item.icon size={22} className="text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-base mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
