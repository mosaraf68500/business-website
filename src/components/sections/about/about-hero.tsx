import { ArrowDown } from "lucide-react";

import { MotionDiv, MotionH1, MotionP, MotionSpan } from "@/components/shared/motion";
import { RemoteVisual } from "@/components/shared/remote-visual";

/** "We're on a Mission to Transform Businesses Digitally" hero with side image. */
export function AboutHero() {
  return (
    <section className="relative flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 lg:pt-40 lg:pb-24 lg:pb-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 w-[400px] lg:w-[700px] h-[400px] lg:h-[700px] bg-primary/5 rounded-full blur-[120px] -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-accent/5 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, hsl(var(--accent)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <MotionSpan
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold mb-6 border border-primary/20"
            >
              About MS Web Solution
            </MotionSpan>
            <MotionH1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6"
            >
              We&apos;re on a Mission to <span className="text-accent">Transform Businesses</span> Digitally
            </MotionH1>
            <MotionP
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              Since our founding, we&apos;ve helped 120+ businesses across the globe build powerful digital products,
              scale their online presence, and achieve measurable growth.
            </MotionP>
            <MotionDiv
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center lg:justify-start"
            >
              <a
                href="#our-story"
                aria-label="Scroll to our story"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors animate-bounce"
              >
                <ArrowDown size={18} />
              </a>
            </MotionDiv>
          </div>

          <MotionDiv
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              <RemoteVisual variant="call" className="sm:aspect-[4/3]" />
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
