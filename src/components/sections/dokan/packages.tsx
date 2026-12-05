import { Check, MessageCircle } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { whatsappLink } from "./contact";

interface DokanPackage {
  name: string;
  /** Bangla-digit prices, without the ৳ sign. */
  price: string;
  regularPrice: string;
  discount: string;
  tagline: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
}

const PACKAGES: DokanPackage[] = [
  {
    name: "ল্যান্ডিং পেজ",
    price: "৩,৯৯৯",
    regularPrice: "৬,৯৯৯",
    discount: "৪৩%",
    tagline: "একটি প্রোডাক্টের জন্য",
    description: "একটি প্রোডাক্ট বুস্টিং বা ফেসবুক অ্যাডের জন্য পারফেক্ট সিঙ্গেল প্রোডাক্ট ল্যান্ডিং পেজ।",
    features: [
      "সিঙ্গেল প্রোডাক্ট ল্যান্ডিং পেজ",
      "অর্ডার ফর্ম ও কাস্টম ডিজাইন",
      "মোবাইল রেসপনসিভ",
      "ফেসবুক পিক্সেল সেটআপ",
      "ক্যাশ অন ডেলিভারি অপশন",
      "১ সপ্তাহ ফ্রি সাপোর্ট",
    ],
    highlighted: false,
  },
  {
    name: "কমপ্লিট দোকান",
    price: "৮,৭৯৯",
    regularPrice: "১৪,৯৯৯",
    discount: "৪১%",
    tagline: "মাসিক হোস্টিং + বার্ষিক ডোমেইন ফ্রি",
    description: "ফুল ফাংশনাল ই-কমার্স ওয়েবসাইট সাথে পেমেন্ট গেটওয়ে ও ডেলিভারি ইন্টিগ্রেশন।",
    features: [
      "কমপ্লিট ই-কমার্স ওয়েবসাইট",
      "ফ্রি ডোমেইন (১ বছর)",
      "ফ্রি হোস্টিং (১ মাস)",
      "বিকাশ, নগদ, রকেট গেটওয়ে",
      "কুরিয়ার API ইন্টিগ্রেশন",
      "আনলিমিটেড প্রোডাক্ট আপলোড",
      "অ্যাডমিন প্যানেল ও ট্রেনিং",
      "১ মাস ফ্রি সাপোর্ট",
    ],
    highlighted: true,
    badge: "জনপ্রিয়",
  },
  {
    name: "প্রিমিয়াম দোকান",
    price: "১৪,৬৯৯",
    regularPrice: "২৪,৯৯৯",
    discount: "৪১%",
    tagline: "বার্ষিক ডোমেইন + হোস্টিং ফ্রি",
    description: "বড় ব্যবসার জন্য প্রিমিয়াম ই-কমার্স সলিউশন, সম্পূর্ণ এক বছরের ফ্রি সার্ভিস সহ।",
    features: [
      "প্রিমিয়াম কাস্টম ডিজাইন",
      "ফ্রি ডোমেইন (১ বছর)",
      "ফ্রি হোস্টিং (১ বছর)",
      "সব পেমেন্ট গেটওয়ে",
      "মাল্টি কুরিয়ার সাপোর্ট",
      "আনলিমিটেড প্রোডাক্ট ও ক্যাটাগরি",
      "অ্যাডভান্সড SEO সেটআপ",
      "ফেসবুক পিক্সেল ও Google Analytics",
      "৩ মাস ফ্রি সাপোর্ট ও মেইনটেনেন্স",
    ],
    highlighted: false,
    badge: "বেস্ট ভ্যালু",
  },
];

const PAYMENT_PROMISES = [
  { icon: "✓", text: "এককালীন ফি" },
  { icon: "✗", text: "মাসিক ফি নেই" },
  { icon: "✗", text: "লুকানো খরচ নেই" },
  { icon: "♾️", text: "লাইফটাইম মালিকানা" },
];

/** Bangla one-time-payment package cards (`#pricing`). */
export function DokanPackages() {
  return (
    <section id="pricing" className="py-14 md:py-20 bg-muted/30 border-b border-border scroll-mt-20">
      <div className="container mx-auto">
        <MotionDiv
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400 text-black text-xs font-bold mb-3 shadow-md">
            💰 ১০০% এককালীন পেমেন্ট — কোনো মাসিক ফি নেই
          </span>
          <h2 className="font-bangla-display text-3xl md:text-4xl font-bold mb-3">আমাদের প্যাকেজসমূহ</h2>
          <p className="text-muted-foreground text-lg">আপনার বাজেট অনুযায়ী সঠিক প্যাকেজ বেছে নিন</p>
        </MotionDiv>

        <div className="max-w-3xl mx-auto mb-8 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
          {PAYMENT_PROMISES.map((promise) => (
            <div
              key={promise.text}
              className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 rounded-lg bg-card border border-emerald-500/30 text-xs sm:text-sm font-semibold"
            >
              <span className="text-emerald-600 dark:text-emerald-400 text-base">{promise.icon}</span>
              <span className="font-bangla-display">{promise.text}</span>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {PACKAGES.map((pkg, index) => (
            <MotionDiv
              key={pkg.name}
              className={cn(
                "relative bg-card border-2 rounded-2xl p-7 flex flex-col",
                pkg.highlighted ? "border-primary shadow-2xl shadow-primary/20 md:scale-105" : "border-border",
              )}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {pkg.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                  {pkg.badge}
                </span>
              )}
              <span className="absolute top-4 right-4 inline-flex items-center gap-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-md shadow-md rotate-3">
                -{pkg.discount} OFF
              </span>
              <h3 className="font-bangla-display font-bold text-2xl mb-1">{pkg.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{pkg.tagline}</p>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base text-muted-foreground line-through decoration-red-500/70 decoration-2">
                    ৳{pkg.regularPrice}
                  </span>
                  <span className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded">
                    -{pkg.discount}
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl md:text-5xl font-bold text-primary">৳{pkg.price}</span>
                  <span className="text-muted-foreground text-sm">টাকা</span>
                </div>
                <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wide">
                  ✓ One-Time Payment · মাসিক ফি নেই
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{pkg.description}</p>
              <ul className="space-y-3 mb-7 flex-1">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={cn(
                  "w-full h-11",
                  pkg.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-foreground text-background hover:bg-foreground/90",
                )}
                asChild
              >
                <a
                  href={whatsappLink(`আমি "${pkg.name}" প্যাকেজ অর্ডার করতে চাই।`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} /> এই প্যাকেজ অর্ডার করুন
                </a>
              </Button>
            </MotionDiv>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          * সব দাম এককালীন, কোনো লুকানো খরচ নেই। কাস্টম ফিচারের জন্য আলাদা কোটেশন।
        </p>
      </div>
    </section>
  );
}
