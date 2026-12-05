import { Quote } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

interface ProjectTestimonialProps {
  quote: string;
  name?: string;
  role?: string;
}

export function ProjectTestimonial({ quote, name, role }: ProjectTestimonialProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center p-8 sm:p-12 rounded-2xl border border-border bg-card"
        >
          <Quote size={32} className="text-accent/20 mx-auto mb-6" />
          <p className="text-base sm:text-lg text-foreground/90 leading-relaxed mb-6">&quot;{quote}&quot;</p>
          <div>
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-muted-foreground">{role}</p>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
