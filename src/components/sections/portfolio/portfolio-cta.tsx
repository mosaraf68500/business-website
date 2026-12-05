import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

/** "Have a Project in Mind?" banner at the bottom of /portfolio. */
export function PortfolioCTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden p-10 sm:p-14 md:p-20 text-center bg-accent"
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
          <div className="relative z-10">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
              Have a Project in Mind?
            </h2>
            <p className="text-accent-foreground/80 max-w-lg mx-auto mb-8 text-sm sm:text-base">
              Let&apos;s turn your idea into a reality. Get in touch and we&apos;ll craft the perfect solution for your
              business.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 group px-8"
              >
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/50 text-white bg-white/10 hover:bg-white/20 px-8"
              >
                <Link href="/book-call">Get a Free Quote</Link>
              </Button>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
