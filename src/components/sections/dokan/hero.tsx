import { Check, MessageCircle, Package, Sparkles, Wallet } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

import { CheckoutMockup } from "./checkout-mockup";
import { whatsappLink } from "./contact";

const TRUST_POINTS = ["ফ্রি ডোমেইন", "ফ্রি হোস্টিং", "৩-৭ দিনে ডেলিভারি", "১০০% সিকিউর"];

export function DokanHero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
      <div className="absolute top-20 -right-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container mx-auto relative z-10 py-14 md:py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <MotionDiv initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
                <Sparkles size={14} /> বাংলাদেশের #১ ই-কমার্স সলিউশন
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold border border-red-500/30 animate-pulse">
                🔥 ৪৩% OFF
              </span>
            </div>

            <h1 className="font-bangla-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="text-primary">৩,৯৯৯ টাকায়</span> শুরু করুন <span className="text-primary">অনলাইন দোকান</span>
            </h1>

            <div className="flex flex-wrap items-baseline gap-3 mb-5">
              <span className="text-base md:text-lg text-muted-foreground line-through decoration-red-500/60 decoration-2">
                রেগুলার ৳৬,৯৯৯
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
                সেভ ৳৩,০০০
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-400 text-black text-xs font-bold shadow-sm">
                ✓ ONE-TIME PAYMENT
              </span>
            </div>

            <div className="mb-6 rounded-xl border-2 border-emerald-500/40 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent p-3 sm:p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500 text-white flex items-center justify-center">
                  <Wallet size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bangla-display font-bold text-sm sm:text-base mb-0.5">
                    <span className="text-red-600 dark:text-red-500">একবার পেমেন্ট</span>, সারাজীবন আপনার!
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-bangla-display">
                    Shopify-তে মাসে ৳৩,৫০০+ দিতে হয়। আমাদের কাছে{" "}
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">শুধু একবার পেমেন্ট</span> — ১ বছরে
                    সেভ ৳৪২,০০০+
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 text-base"
                asChild
              >
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} /> WhatsApp এ অর্ডার করুন
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-6 text-base" asChild>
                <a href="#pricing">
                  <Package size={18} /> প্যাকেজ দেখুন
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <div className="flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-400">
                <Check size={16} /> এককালীন পেমেন্ট
              </div>
              {TRUST_POINTS.map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <Check size={16} className="text-primary" /> {point}
                </div>
              ))}
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <CheckoutMockup />
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
