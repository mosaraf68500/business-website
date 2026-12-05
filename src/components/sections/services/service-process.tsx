import { MotionDiv } from "@/components/shared/motion";
import type { ProcessStepItem, ServiceHeadingContent } from "@/data/services/types";
import { cn } from "@/lib/utils";

import { ServiceSectionHeading } from "./section-heading";

interface ServiceProcessProps {
  heading: ServiceHeadingContent;
  steps: ProcessStepItem[];
  muted?: boolean;
}

/** Four numbered process cards ("Our Process"). */
export function ServiceProcess({ heading, steps, muted = false }: ServiceProcessProps) {
  return (
    <section className={cn("py-16 sm:py-20 lg:py-24", muted && "bg-muted/40")}>
      <div className="container mx-auto">
        <ServiceSectionHeading {...heading} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <MotionDiv
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative p-6 rounded-2xl border border-border bg-card"
            >
              <span className="text-4xl font-heading font-black text-accent/10 absolute top-4 right-5">
                {step.step}
              </span>
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <step.icon size={20} className="text-accent" />
              </div>
              <h3 className="font-heading font-bold text-base mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
