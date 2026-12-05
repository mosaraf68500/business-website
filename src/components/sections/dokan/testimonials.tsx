import { Star } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

const TESTIMONIALS = [
  {
    name: "রহিম উদ্দিন",
    role: "ফ্যাশন হাউজ মালিক",
    text: "মাত্র ৫ দিনে আমার দোকান অনলাইন হয়ে গেছে। বিকাশ পেমেন্ট সব ঠিকঠাক কাজ করছে। ধন্যবাদ MS Web Solution কে।",
  },
  {
    name: "সুমাইয়া আক্তার",
    role: "কসমেটিকস বিজনেস",
    text: "ডিজাইন অনেক সুন্দর হয়েছে। প্রতি মাসে অর্ডার বেড়েই চলেছে। সাপোর্ট টিম সবসময় হেল্প করে।",
  },
  {
    name: "করিম মিয়া",
    role: "ইলেকট্রনিক্স শপ",
    text: "দাম অনুযায়ী যা পেয়েছি তা অসাধারণ। কুরিয়ার ইন্টিগ্রেশন থাকায় অর্ডার ম্যানেজ করতে অনেক সহজ।",
  },
];

export function DokanTestimonials() {
  return (
    <section className="py-14 md:py-20 bg-muted/30 border-b border-border">
      <div className="container mx-auto max-w-5xl">
        <MotionDiv
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-bangla-display text-3xl md:text-4xl font-bold mb-3">আমাদের ক্লায়েন্টরা যা বলছেন</h2>
        </MotionDiv>
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((testimonial, index) => (
            <MotionDiv
              key={testimonial.name}
              className="bg-card border border-border rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex mb-3">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} size={15} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-5">&quot;{testimonial.text}&quot;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
