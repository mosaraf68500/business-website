import { CircleCheck } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

import { SectionHeader } from "./section-header";

/** "Key Outcomes" grid of result statements. */
export function ProjectResults({ results }: { results: string[] }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <SectionHeader className="mb-12" badge="Results" title="Key " highlight="Outcomes" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {results.map((result, i) => (
            <MotionDiv
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-border bg-card text-center"
            >
              <CircleCheck size={24} className="text-accent mx-auto mb-3" />
              <p className="text-base font-semibold leading-snug">{result}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
