import { MotionDiv, MotionH1, MotionP, MotionSpan } from "@/components/shared/motion";

/** "Let's Start Your Next Project Together" hero with side image. */
export function ContactHero() {
  return (
    <section className="relative flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 lg:pt-40 lg:pb-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 w-[400px] lg:w-[700px] h-[400px] lg:h-[700px] bg-accent/5 rounded-full blur-[120px] -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-primary/5 rounded-full blur-[100px]" />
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
              Get in Touch
            </MotionSpan>
            <MotionH1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6"
            >
              Let&apos;s Start Your <span className="text-accent">Next Project</span> Together
            </MotionH1>
            <MotionP
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Have a question, project idea, or want to explore how we can help your business grow? We&apos;d love to
              hear from you.
            </MotionP>
          </div>

          <MotionDiv
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-contact.jpg"
                alt="Digital connection concept with hands reaching towards each other"
                width={1024}
                height={768}
                loading="lazy"
                className="w-full h-auto rounded-3xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
