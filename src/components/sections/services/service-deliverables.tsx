import { Clock } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import type { DeliverableItem, ServiceHeadingContent } from "@/data/services/types";

import { ServiceSectionHeading } from "./section-heading";

interface ServiceDeliverablesProps {
  heading: ServiceHeadingContent;
  items: DeliverableItem[];
}

/**
 * Four text-only cards on a muted band – "What You Receive" (graphics design)
 * and "Video Formats" (video editing, items carry a `duration`).
 */
export function ServiceDeliverables({ heading, items }: ServiceDeliverablesProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <ServiceSectionHeading {...heading} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <MotionDiv
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl border border-border bg-card text-center"
            >
              {item.duration ? (
                <>
                  <p className="font-heading font-bold text-accent text-lg mb-1">{item.title}</p>
                  <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center justify-center gap-1">
                    <Clock size={12} />
                    {item.duration}
                  </p>
                </>
              ) : (
                <h3 className="font-heading font-bold text-sm mb-2 text-accent">{item.title}</h3>
              )}
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
