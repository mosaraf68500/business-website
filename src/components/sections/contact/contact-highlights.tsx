import { CircleCheck } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

const highlights = ["Free Consultation", "24hr Response Time", "No Hidden Costs", "NDA Available"];

/** Row of reassurance badges below the contact hero. */
export function ContactHighlights() {
  return (
    <section className="pb-16 sm:pb-20 lg:pb-24">
      <div className="container mx-auto">
        <MotionDiv
          className="flex flex-wrap justify-center gap-6 sm:gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {highlights.map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CircleCheck size={16} className="text-accent" />
              <span>{item}</span>
            </div>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
