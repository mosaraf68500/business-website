import {
  Bell,
  ChartColumn,
  CreditCard,
  Headphones,
  MessageCircle,
  MousePointerClick,
  Package,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
  Truck,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { MotionDiv, MotionSpan } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

import { whatsappLink } from "./contact";

interface DokanFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
  badge?: string;
}

/** The first three are shown as large "hero" cards, the rest in a compact grid. */
const FEATURES: DokanFeature[] = [
  {
    icon: ShieldCheck,
    title: "ফেক অর্ডার প্রটেকশন",
    desc: "নাম্বার ভেরিফিকেশন, IP ব্লকিং ও কুরিয়ার ফ্রড চেক — ভুয়া অর্ডার থেকে ১০০% সুরক্ষা।",
    badge: "নতুন",
  },
  {
    icon: Rocket,
    title: "সুপার ফাস্ট স্পিড",
    desc: "মাত্র ১-২ সেকেন্ডে পেজ লোড। Google PageSpeed-এ ৯০+ স্কোর গ্যারান্টি।",
    badge: "৯৫+ Score",
  },
  { icon: MousePointerClick, title: "ইজি চেকআউট", desc: "মাত্র ১ ক্লিকে অর্ডার — কাস্টমার লগইন ছাড়াই কেনাকাটা।" },
  { icon: CreditCard, title: "সব পেমেন্ট গেটওয়ে", desc: "বিকাশ, নগদ, রকেট, কার্ড — সব পেমেন্ট অপশন।" },
  { icon: Truck, title: "কুরিয়ার ইন্টিগ্রেশন", desc: "Steadfast, Pathao, RedX অটো বুকিং।" },
  { icon: Smartphone, title: "মোবাইল রেসপনসিভ", desc: "সব ডিভাইসে নিখুঁত পারফেক্ট ভিউ।" },
  { icon: Package, title: "স্টক ম্যানেজমেন্ট", desc: "রিয়েল-টাইম ইনভেন্টরি ট্র্যাকিং ও লো-স্টক অ্যালার্ট।" },
  { icon: Tag, title: "ডিসকাউন্ট ও কুপন", desc: "আনলিমিটেড কুপন কোড ও প্রোমো অফার সিস্টেম।" },
  { icon: ChartColumn, title: "অ্যাডভান্সড অ্যানালিটিক্স", desc: "Google Analytics, Facebook Pixel, কনভার্সন ট্র্যাকিং।" },
  { icon: Bell, title: "SMS ও Email নোটিফিকেশন", desc: "অর্ডার কনফার্মেশন ও আপডেট অটো পাঠান।" },
  { icon: Search, title: "SEO অপটিমাইজড", desc: "Google-এ সহজে র‍্যাঙ্ক করুন।" },
  { icon: Headphones, title: "২৪/৭ লাইভ সাপোর্ট", desc: "যেকোনো সময় আমাদের টিম পাশে।" },
];

const PRIMARY_FEATURE_COUNT = 3;

export function DokanFeatures() {
  const primary = FEATURES.slice(0, PRIMARY_FEATURE_COUNT);
  const secondary = FEATURES.slice(PRIMARY_FEATURE_COUNT);

  return (
    <section className="relative py-12 md:py-16 bg-muted/30 border-b border-border overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="container mx-auto relative z-10">
        <MotionDiv
          className="text-center mb-8 md:mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20 mb-3">
            <Sparkles size={12} /> প্রিমিয়াম ফিচার
          </span>
          <h2 className="font-bangla-display text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-tight">
            কেন আমাদের <span className="text-primary">ই-কমার্স দোকান</span> সেরা?
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            শুধু ওয়েবসাইট নয় — সম্পূর্ণ বিজনেস সলিউশন যা সেলস বাড়ায়
          </p>
        </MotionDiv>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          {primary.map(({ icon: Icon, title, desc, badge }, index) => (
            <MotionDiv
              key={title}
              className="group relative flex items-center gap-3 rounded-xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-3 sm:p-4 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/40 transition-colors cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <MotionSpan
                aria-hidden
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent -translate-x-full pointer-events-none"
                whileHover={{ translateX: "100%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
              <MotionDiv
                className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center"
                whileHover={{ rotate: [0, -8, 8, -4, 0], scale: 1.12 }}
                whileTap={{ scale: 0.9, rotate: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 12 }}
              >
                <Icon size={20} strokeWidth={2.2} />
              </MotionDiv>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-bangla-display font-bold text-sm sm:text-base truncate">{title}</h3>
                  {badge && (
                    <MotionSpan
                      className="text-xs font-bold px-1.5 py-0.5 rounded bg-primary text-primary-foreground flex-shrink-0"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.92 }}
                    >
                      {badge}
                    </MotionSpan>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-snug line-clamp-2">{desc}</p>
              </div>
            </MotionDiv>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-2.5">
          {secondary.map(({ icon: Icon, title, desc }, index) => (
            <MotionDiv
              key={title}
              className="group flex items-start gap-2.5 rounded-lg border border-border bg-card p-2.5 sm:p-3 hover:border-primary/40 hover:bg-primary/5 transition-colors cursor-pointer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
            >
              <MotionDiv
                className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                whileHover={{ rotate: 12, scale: 1.15 }}
                whileTap={{ scale: 0.85, rotate: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 14 }}
              >
                <Icon size={15} strokeWidth={2.2} />
              </MotionDiv>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-xs sm:text-sm leading-tight mb-0.5">{title}</h3>
                <p className="text-xs sm:text-xs text-muted-foreground leading-snug line-clamp-2">{desc}</p>
              </div>
            </MotionDiv>
          ))}
        </div>

        <MotionDiv
          className="mt-6 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="hidden sm:flex w-10 h-10 rounded-lg bg-primary text-primary-foreground items-center justify-center flex-shrink-0">
              <Zap size={18} />
            </div>
            <div>
              <div className="font-bangla-display font-bold text-sm sm:text-base">আরও ৫০+ অ্যাডভান্সড ফিচার!</div>
              <p className="text-xs text-muted-foreground">মাল্টি ভেন্ডর, লয়ালটি, অ্যাফিলিয়েট, পয়েন্ট রিওয়ার্ড — সব আছে।</p>
            </div>
          </div>
          <Button size="sm" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
            <a href={whatsappLink("আমি সব ফিচার সম্পর্কে বিস্তারিত জানতে চাই।")} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={14} /> বিস্তারিত জানুন
            </a>
          </Button>
        </MotionDiv>
      </div>
    </section>
  );
}
