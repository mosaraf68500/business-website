import { MotionDiv } from "@/components/shared/motion";

import { MotionDetails } from "./motion";

const FAQS = [
  {
    q: "ওয়েবসাইট তৈরি করতে কত সময় লাগবে?",
    a: "ল্যান্ডিং পেজ ২-৩ দিন, কমপ্লিট দোকান ৫-৭ দিন এবং প্রিমিয়াম দোকান ৭-১০ দিনের মধ্যে ডেলিভারি দিই।",
  },
  {
    q: "আমি কি নিজে প্রোডাক্ট আপলোড করতে পারব?",
    a: "অবশ্যই! আমরা আপনাকে সম্পূর্ণ অ্যাডমিন প্যানেল ট্রেনিং দিব যাতে আপনি নিজেই প্রোডাক্ট, প্রাইস, অর্ডার ম্যানেজ করতে পারেন।",
  },
  {
    q: "পেমেন্ট কীভাবে নিতে হবে?",
    a: "৫০% অগ্রিম ও বাকি ৫০% ডেলিভারির সময়। বিকাশ, নগদ, ব্যাংক ট্রান্সফার সব অপশন আছে।",
  },
  {
    q: "ডোমেইন হোস্টিং রিনিউ এর খরচ কত?",
    a: "১ বছর পর ডোমেইন ১,২০০ টাকা ও হোস্টিং প্যাকেজ অনুযায়ী ৩,০০০-৬,০০০ টাকা রিনিউ ফি।",
  },
  {
    q: "কাস্টম ফিচার যোগ করা যাবে?",
    a: "হ্যাঁ, যেকোনো কাস্টম ফিচার যেমন মাল্টি ভেন্ডর, লয়ালটি প্রোগ্রাম, সাবস্ক্রিপশন সিস্টেম যোগ করা সম্ভব।",
  },
];

/** Native `<details>` accordion (no JS needed to toggle). */
export function DokanFaq() {
  return (
    <section className="py-14 md:py-20 border-b border-border">
      <div className="container mx-auto max-w-3xl">
        <MotionDiv
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-bangla-display text-3xl md:text-4xl font-bold mb-3">সাধারণ প্রশ্ন উত্তর</h2>
        </MotionDiv>
        <div className="space-y-3">
          {FAQS.map((faq, index) => (
            <MotionDetails
              key={faq.q}
              className="group bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <summary className="flex justify-between items-center cursor-pointer font-semibold text-base">
                {faq.q}
                <span className="text-primary text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
            </MotionDetails>
          ))}
        </div>
      </div>
    </section>
  );
}
