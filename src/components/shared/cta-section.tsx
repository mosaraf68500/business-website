import Link from "next/link";
import { ArrowRight, Mail, Phone, Sparkles } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { siteSettings } from "@/config/site";

interface CTASectionProps {
  title?: string;
  description?: string;
}

/** Full-width blue "Ready to Build Something Amazing?" call-to-action banner. */
export function CTASection({
  title = "Ready to Build Something Amazing?",
  description = "Get a free consultation and detailed project proposal within 24 hours. Let's transform your vision into reality.",
}: CTASectionProps) {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <MotionDiv
          className="relative rounded-3xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent via-primary to-[#0E2A7A]" aria-hidden />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
          <div className="relative z-10 p-12 md:p-20 text-center">
            <MotionDiv
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Sparkles size={44} className="text-white/80" />
            </MotionDiv>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">{title}</h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">{description}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button
                asChild
                size="lg"
                className="bg-white text-accent hover:bg-white/90 text-base px-8 h-12 group shadow-xl font-bold"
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
                className="border-white/40 text-white bg-white/10 hover:bg-white/20 text-base px-8 h-12"
              >
                <Link href="/book-call">Schedule a Call</Link>
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <Phone size={14} /> {siteSettings.phone}
              </span>
              <span className="flex items-center gap-2">
                <Mail size={14} /> {siteSettings.email}
              </span>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
