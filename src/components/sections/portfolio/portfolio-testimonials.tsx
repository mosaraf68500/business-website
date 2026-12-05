import { Quote } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import type { PortfolioProject } from "@/types/content";

import { SectionHeader } from "./section-header";

const MAX_TESTIMONIALS = 3;

/** Client quotes pulled from the first projects that have a testimonial. Renders nothing if none. */
export function PortfolioTestimonials({ projects }: { projects: PortfolioProject[] }) {
  const items = projects.filter((p) => p.testimonialQuote).slice(0, MAX_TESTIMONIALS);
  if (items.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <SectionHeader
          className="mb-12"
          badge="Client Feedback"
          title="What Our Clients "
          highlight="Say"
          description="Don't take our word for it — hear from the businesses we've helped succeed."
        />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {items.map((project, i) => (
            <MotionDiv
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-6 sm:p-8 rounded-2xl border border-border bg-card"
            >
              <Quote size={28} className="text-accent/20 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">&quot;{project.testimonialQuote}&quot;</p>
              <div className="border-t border-border pt-4">
                <p className="text-sm font-semibold">{project.testimonialName}</p>
                <p className="text-sm text-muted-foreground">{project.testimonialRole}</p>
                <p className="text-xs text-accent font-medium mt-1">Project: {project.title}</p>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
