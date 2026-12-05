import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import type { ServiceCtaContent } from "@/data/services/types";

/** Closing full-bleed CTA: team photo under an accent overlay with "book a call" + "contact" buttons. */
export function ServiceCta({ title, description, primaryLabel }: ServiceCtaContent) {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent via-primary to-[#0E2A7A]" aria-hidden>
        <div
          className="absolute inset-0 opacity-15"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }}
        />
      </div>
      <div className="container mx-auto text-center relative z-10">
        <MotionDiv initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-accent-foreground mb-4">{title}</h2>
          <p className="text-accent-foreground/80 max-w-xl mx-auto mb-8 text-lg">{description}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-background text-foreground hover:bg-background/90 shadow-xl group">
              <Link href="/book-call">
                {primaryLabel}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/50 text-white bg-white/10 hover:bg-white/20"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
