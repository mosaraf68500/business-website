import { Quote, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/content";

interface TestimonialCardProps {
  testimonial: Testimonial;
  /** Highlights the centre card of the desktop carousel. */
  featured?: boolean;
}

export function TestimonialCard({ testimonial, featured = false }: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "relative p-7 sm:p-8 rounded-2xl border transition-all duration-300 h-full flex flex-col",
        featured ? "bg-card border-accent/20 shadow-xl shadow-accent/5" : "bg-card border-border",
      )}
    >
      <Quote size={28} className="text-accent/15 mb-4" />
      <p className="text-base text-foreground/90 leading-relaxed mb-6 flex-1">&quot;{testimonial.text}&quot;</p>
      <div className="flex items-center gap-1 mb-5">
        {Array.from({ length: testimonial.rating }, (_, i) => (
          <Star key={i} size={15} className="fill-accent text-accent" />
        ))}
      </div>
      <div className="flex items-center gap-3 pt-5 border-t border-border">
        <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-sm font-bold text-accent-foreground flex-shrink-0">
          {testimonial.avatar}
        </div>
        <div>
          <p className="font-heading font-bold text-sm">{testimonial.name}</p>
          <p className="text-muted-foreground text-xs">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
