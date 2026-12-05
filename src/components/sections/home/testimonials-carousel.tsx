"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/content";

import { TestimonialCard } from "./testimonial-card";

/** Auto-advance interval in ms. */
const AUTOPLAY_MS = 6000;

const arrowClass =
  "absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-card border border-border shadow-lg flex items-center justify-center hover:border-accent/40 hover:text-accent hover:shadow-accent/10 transition-all z-20";

/**
 * Testimonials slider: one card on mobile, a three-card window (prev / current / next)
 * on desktop, auto-advancing every 6s with arrow and dot navigation.
 */
export function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [current, setCurrent] = useState(0);
  const count = testimonials.length;

  useEffect(() => {
    if (count <= 1) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [count]);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + count) % count), [count]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % count), [count]);

  if (count === 0) return null;

  // Up to three testimonials are shown as-is; otherwise show a window centred on `current`.
  const visible =
    count <= 3
      ? testimonials.map((t, index) => ({ testimonial: t, index }))
      : [-1, 0, 1].map((offset) => {
          const index = (current + offset + count) % count;
          return { testimonial: testimonials[index], index };
        });

  return (
    <>
      <div className="relative">
        {count > 1 && (
          <>
            <button type="button" onClick={prev} aria-label="Previous testimonial" className={cn(arrowClass, "-left-4 lg:-left-6")}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={next} aria-label="Next testimonial" className={cn(arrowClass, "-right-4 lg:-right-6")}>
              <ChevronRight size={18} />
            </button>
          </>
        )}

        <div className="block lg:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
            >
              <TestimonialCard testimonial={testimonials[current]} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map(({ testimonial, index }, position) => {
              const featured = position === 1;
              return (
                <motion.div
                  key={index}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: featured ? 1 : 0.7, scale: featured ? 1 : 0.95 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={featured ? "z-10" : "z-0"}
                >
                  <TestimonialCard testimonial={testimonial} featured={featured} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {count > 1 && (
        <div className="flex justify-center mt-6">
          {testimonials.map((t, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === current}
              onClick={() => setCurrent(i)}
              className="group h-11 min-w-[28px] px-1.5 flex items-center justify-center"
            >
              <span
                className={cn(
                  "block h-2.5 rounded-full transition-all duration-300",
                  i === current ? "bg-accent w-8" : "bg-border w-2.5 group-hover:bg-accent/40",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
