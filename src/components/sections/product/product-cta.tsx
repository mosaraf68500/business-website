import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

interface ProductCTAProps {
  title: string;
  description: string;
  /** Background image, overlaid with the accent colour. */
  image: string;
}

/** Closing call-to-action banner of the product pages (image + accent overlay). */
export function ProductCTA({ title, description, image }: ProductCTAProps) {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-accent/85" />
      </div>
      <div className="container mx-auto text-center relative z-10">
        <Reveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-accent-foreground mb-4">{title}</h2>
          <p className="text-accent-foreground/80 max-w-xl mx-auto mb-8 text-lg">{description}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-background text-foreground hover:bg-background/90 shadow-xl group">
              <Link href="/book-call">
                Book a Free Demo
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
        </Reveal>
      </div>
    </section>
  );
}
