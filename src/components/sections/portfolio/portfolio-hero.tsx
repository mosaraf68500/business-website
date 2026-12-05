import { MotionH1, MotionP, MotionSpan } from "@/components/shared/motion";

import { DottedBackground } from "./dotted-background";

export function PortfolioHero() {
  return (
    <section className="relative min-h-[50vh] flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 lg:pt-40 lg:pb-24">
      <DottedBackground>
        <div className="absolute top-20 right-1/4 w-[400px] lg:w-[700px] h-[400px] lg:h-[700px] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-primary/5 rounded-full blur-[100px]" />
      </DottedBackground>
      <div className="container mx-auto text-center">
        <MotionSpan
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs sm:text-sm font-semibold mb-6 border border-accent/20"
        >
          Our Work
        </MotionSpan>
        <MotionH1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6 max-w-3xl mx-auto"
        >
          Projects That Speak <span className="text-accent">Results</span>
        </MotionH1>
        <MotionP
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Explore our curated collection of successful digital products, brands, and campaigns we&apos;ve delivered
          for clients worldwide.
        </MotionP>
      </div>
    </section>
  );
}
