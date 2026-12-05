import { MessageCircle, Phone } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

import { dokanPhone, dokanTelLink, whatsappLink } from "./contact";

export function DokanFinalCTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
      <div className="container mx-auto text-center max-w-3xl">
        <MotionDiv initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400 text-black text-xs font-bold mb-4">
            ✓ এককালীন পেমেন্ট · ✓ মাসিক ফি নেই · ✓ লাইফটাইম মালিকানা
          </span>
          <h2 className="font-bangla-display text-3xl md:text-5xl font-bold mb-5 leading-tight">
            আজই শুরু করুন আপনার অনলাইন ব্যবসা!
          </h2>
          <p className="text-lg md:text-xl opacity-90 mb-8">
            দেরি না করে এখনই WhatsApp এ মেসেজ দিন বা কল করুন। ফ্রি কনসালটেশন!
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 h-12 px-6 text-base"
              asChild
            >
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} /> WhatsApp এ মেসেজ
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-6 text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <a href={dokanTelLink}>
                <Phone size={18} /> {dokanPhone}
              </a>
            </Button>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
