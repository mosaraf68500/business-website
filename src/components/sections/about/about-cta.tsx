import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

/** About page closing banner: "Want to Work With Us?". */
export function AboutCTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <MotionDiv
          className="relative rounded-3xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent via-primary to-[#0E2A7A]" aria-hidden />
          <div className="relative z-10 p-10 sm:p-14 md:p-20 text-center">
            <Sparkles size={36} className="text-white/70 mx-auto mb-5" />
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Want to Work With Us?
            </h2>
            <p className="text-white/80 text-base sm:text-lg max-w-lg mx-auto mb-8">
              Let&apos;s discuss how we can help you achieve your digital goals. Get a free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-accent hover:bg-white/90 font-bold px-8 h-12 group shadow-xl"
              >
                <Link href="/book-call">
                  Get a Free Quote
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/50 text-white bg-white/10 hover:bg-white/20 px-8 h-12"
              >
                <Link href="/portfolio">View Our Work</Link>
              </Button>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
