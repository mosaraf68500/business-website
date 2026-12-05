import type { LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

export interface ProductProcessStep {
  step: string;
  icon: LucideIcon;
  title: string;
  desc: string;
}

/** Four numbered implementation steps ("01" … "04"). */
export function ProductProcessSteps({ steps }: { steps: ProductProcessStep[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {steps.map(({ step, icon: Icon, title, desc }, i) => (
        <MotionDiv
          key={step}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="relative p-6 rounded-2xl border border-border bg-card"
        >
          <span className="text-4xl font-heading font-black text-accent/10 absolute top-4 right-5">{step}</span>
          <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
            <Icon size={20} className="text-accent" />
          </div>
          <h3 className="font-heading font-bold text-base mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
        </MotionDiv>
      ))}
    </div>
  );
}
