import { CircleCheck } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

import { SectionHeader } from "./section-header";

const INCLUDED_ITEMS = [
  "Custom UI/UX Design",
  "Admin Dashboard",
  "Order Management System",
  "Customer Accounts & Wishlist",
  "Coupon & Discount Engine",
  "Email Notifications",
  "Review & Ratings System",
  "Live Chat Integration",
  "Social Media Integration",
  "Google Analytics Setup",
];

/** "Every Store Comes With" checklist. */
export function EcommerceIncluded() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <SectionHeader eyebrow="Included" title="Every Store" highlight="Comes With" className="mb-10" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {INCLUDED_ITEMS.map((item, index) => (
            <MotionDiv
              key={item}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
            >
              <CircleCheck size={18} className="text-accent flex-shrink-0" />
              <span className="text-sm font-medium">{item}</span>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
