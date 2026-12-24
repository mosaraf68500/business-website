import { Phone } from "lucide-react";

import { MotionDiv, MotionH1, MotionP, MotionSpan } from "@/components/shared/motion";
import { RemoteVisual } from "@/components/shared/remote-visual";

export function BookingHero() {
  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 lg:pt-40 lg:pb-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -translate-x-1/2" />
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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs sm:text-sm font-semibold mb-6 border border-accent/20"
            >
              <Phone size={14} /> Free Consultation
            </MotionSpan>
            <MotionH1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6"
            >
              Schedule a <span className="text-accent">Free Call</span> With Us
            </MotionH1>
            <MotionP
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Pick a time that works for you. Our experts will discuss your project, answer questions, and provide a
              tailored proposal — all in 30 minutes.
            </MotionP>
          </div>
          <MotionDiv
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <RemoteVisual variant="call" className="sm:aspect-[4/3]" />
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
