import { CircleCheck } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

/** Side-by-side "The Challenge" / "Our Solution" cards. */
export function ProjectCaseStudy({ challenge, solution }: { challenge?: string; solution?: string }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 rounded-2xl border border-border bg-card"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-primary font-bold text-sm">?</span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold mb-4">The Challenge</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{challenge}</p>
          </MotionDiv>
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 sm:p-8 rounded-2xl border border-accent/20 bg-accent/5"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
              <CircleCheck size={18} className="text-accent" />
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold mb-4">Our Solution</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{solution}</p>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
