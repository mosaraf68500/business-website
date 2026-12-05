import { MotionDiv } from "@/components/shared/motion";

const STEPS = [
  { num: "১", title: "যোগাযোগ", desc: "WhatsApp বা কলে আমাদের সাথে যোগাযোগ করুন।" },
  { num: "২", title: "প্যাকেজ ও ডিজাইন", desc: "প্যাকেজ ও টেমপ্লেট পছন্দ করুন।" },
  { num: "৩", title: "ডেভেলপমেন্ট", desc: "আমরা ৩-৭ দিনে আপনার দোকান তৈরি করব।" },
  { num: "৪", title: "ডেলিভারি ও ট্রেনিং", desc: "ওয়েবসাইট হস্তান্তর ও অ্যাডমিন ট্রেনিং।" },
];

export function DokanProcess() {
  return (
    <section className="py-14 md:py-20 border-b border-border">
      <div className="container mx-auto max-w-5xl">
        <MotionDiv
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-bangla-display text-3xl md:text-4xl font-bold mb-3">কীভাবে কাজ করি আমরা?</h2>
          <p className="text-muted-foreground text-lg">মাত্র ৪টি সহজ ধাপে আপনার দোকান লাইভ</p>
        </MotionDiv>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step, index) => (
            <MotionDiv
              key={step.num}
              className="bg-card border border-border rounded-2xl p-6 text-center relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-primary text-primary-foreground font-bold text-2xl flex items-center justify-center mb-4 font-bangla-display">
                {step.num}
              </div>
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
