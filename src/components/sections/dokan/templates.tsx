import { ArrowRight, Eye, MessageCircle, Sparkles, Zap } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

import { whatsappLink } from "./contact";
import { MotionAnchor } from "./motion";

interface ThemeTemplate {
  name: string;
  desc: string;
  image: string;
}

const TEMPLATES: ThemeTemplate[] = [
  {
    name: "ফ্যাশন ও পোশাক",
    desc: "শাড়ি, পাঞ্জাবি, থ্রি-পিস বা ব্র্যান্ড ক্লথিং দোকানের জন্য আধুনিক ব্লু থিম।",
    image: "/images/theme-fashion.webp",
  },
  {
    name: "গ্রোসারি ও ফুড",
    desc: "অনলাইন বাজার, সবজি, মাছ-মাংস ডেলিভারির জন্য আদর্শ গ্রিন থিম।",
    image: "/images/theme-grocery.webp",
  },
  {
    name: "ইলেকট্রনিক্স ও গ্যাজেট",
    desc: "মোবাইল, ল্যাপটপ, হেডফোন, এক্সেসরিজ বিক্রির জন্য মাল্টি-ক্যাটাগরি স্টোর।",
    image: "/images/theme-gadget.webp",
  },
  {
    name: "ডিজিটাল প্রোডাক্ট",
    desc: "সফটওয়্যার, লাইসেন্স কী, সাবস্ক্রিপশন বিক্রির জন্য পারফেক্ট ডিজাইন।",
    image: "/images/theme-digital.webp",
  },
  {
    name: "ঘড়ি ও লাক্সারি আইটেম",
    desc: "ঘড়ি, জুয়েলারি, প্রিমিয়াম প্রোডাক্ট শোকেস করার জন্য এলিগেন্ট থিম।",
    image: "/images/theme-watch.webp",
  },
];

const TEMPLATE_BUTTON_CLASS = "flex-1 h-9 px-1.5 sm:px-3 text-xs sm:text-xs gap-1 min-w-0";

/** Ready-made theme gallery + "200+ more themes" card. */
export function DokanTemplates() {
  return (
    <section className="py-14 md:py-20 border-b border-border">
      <div className="container mx-auto">
        <MotionDiv
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20 mb-4">
            <Zap size={14} /> রেডিমেড টেমপ্লেট
          </span>
          <h2 className="font-bangla-display text-3xl md:text-4xl font-bold mb-3">আপনার ব্যবসার জন্য পারফেক্ট ডিজাইন</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            যেকোনো টেমপ্লেট পছন্দ করুন বা সম্পূর্ণ কাস্টম ডিজাইন নিন
          </p>
        </MotionDiv>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {TEMPLATES.map((template, index) => (
            <MotionDiv
              key={template.name}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:border-primary/30 transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={template.image}
                  alt={`${template.name} store template preview`}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3 sm:p-5">
                <h3 className="font-bold text-sm sm:text-lg mb-1 sm:mb-2 leading-tight">{template.name}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 leading-snug line-clamp-2">
                  {template.desc}
                </p>
                <div className="flex flex-row gap-1.5 sm:gap-2">
                  <Button size="sm" variant="outline" className={TEMPLATE_BUTTON_CLASS} asChild>
                    <a
                      href={whatsappLink(`আসসালামু আলাইকুম! আমি "${template.name}" থিমের ডেমো দেখতে চাই।`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Eye size={12} className="flex-shrink-0" /> <span className="truncate">ডেমো</span>
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    className={`${TEMPLATE_BUTTON_CLASS} bg-primary text-primary-foreground hover:bg-primary/90`}
                    asChild
                  >
                    <a
                      href={whatsappLink(`আমি "${template.name}" থিমে ই-কমার্স দোকান অর্ডার করতে চাই।`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={12} className="flex-shrink-0" /> <span className="truncate">অর্ডার</span>
                    </a>
                  </Button>
                </div>
              </div>
            </MotionDiv>
          ))}

          <MotionAnchor
            href={whatsappLink("আসসালামু আলাইকুম! আমি আপনাদের সব ই-কমার্স থিম দেখতে চাই।")}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 border-2 border-dashed border-primary/30 rounded-2xl overflow-hidden hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all flex flex-col items-center justify-center text-center p-3 sm:p-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: TEMPLATES.length * 0.05 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.15),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 w-full">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-4 rounded-xl sm:rounded-2xl bg-primary/15 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <Sparkles className="text-primary w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div className="font-bangla-display text-3xl sm:text-5xl md:text-6xl font-bold text-primary mb-1 sm:mb-2 leading-none">
                ২০০+
              </div>
              <h3 className="font-bangla-display font-bold text-sm sm:text-xl md:text-2xl mb-1.5 sm:mb-3 leading-tight">
                আরও থিম উপলব্ধ
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-5 leading-snug max-w-xs mx-auto line-clamp-2 sm:line-clamp-none">
                ২০০+ রেডিমেড থিম থেকে পছন্দ করুন
              </p>
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-xs sm:text-sm group-hover:bg-primary/90 transition-colors">
                <MessageCircle size={12} /> সব থিম দেখুন
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </MotionAnchor>
        </div>
      </div>
    </section>
  );
}
