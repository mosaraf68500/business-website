import { MotionDiv } from "@/components/shared/motion";
import { getTestimonials } from "@/data/testimonials";

import { SectionBadge } from "./section-badge";
import { TestimonialsCarousel } from "./testimonials-carousel";

/** "What Clients Say About Us" testimonials carousel. */
export async function TestimonialsSection() {
  const testimonials = await getTestimonials();

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/50 overflow-hidden">
      <div className="container mx-auto">
        <MotionDiv
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge>Testimonials</SectionBadge>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            What Clients <span className="text-accent">Say About Us</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
            Don&apos;t just take our word for it — hear from the businesses we&apos;ve helped grow.
          </p>
        </MotionDiv>
        <TestimonialsCarousel testimonials={testimonials} />
      </div>
    </section>
  );
}
