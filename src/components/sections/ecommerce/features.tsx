import {
  ChartColumn,
  CreditCard,
  Globe,
  Package,
  Search,
  Shield,
  Smartphone,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

import { SectionHeader } from "./section-header";

interface EcommerceFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const FEATURES: EcommerceFeature[] = [
  {
    icon: Smartphone,
    title: "Fully Responsive",
    desc: "Pixel-perfect across all devices — mobile, tablet, and desktop with smooth UX.",
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    desc: "Stripe, PayPal, Razorpay, bKash, and 20+ payment gateways ready to go.",
  },
  {
    icon: Package,
    title: "Product Management",
    desc: "Unlimited products, variants, categories, inventory tracking, and bulk import/export.",
  },
  {
    icon: Truck,
    title: "Shipping & Logistics",
    desc: "Real-time shipping rates, tracking integration, and multi-zone delivery management.",
  },
  {
    icon: Search,
    title: "SEO Optimized",
    desc: "Built-in SEO tools, meta tags, sitemaps, and schema markup for top search rankings.",
  },
  {
    icon: Shield,
    title: "Fraud Protection",
    desc: "Built-in fraud detection, suspicious order alerts, IP blocking, and chargeback prevention to keep your store safe.",
  },
  {
    icon: ChartColumn,
    title: "Pixel & Conversion Tracking",
    desc: "Facebook Pixel, Google Analytics, TikTok Pixel, and custom event tracking — all pre-configured for maximum ad ROI.",
  },
  {
    icon: Globe,
    title: "Multi-Currency & Language",
    desc: "Sell globally with multi-currency support, auto tax calculation, and localization.",
  },
];

export function EcommerceFeatures() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <SectionHeader
          eyebrow="Features"
          title="Everything You Need to"
          highlight="Sell Online"
          description="Feature-rich eCommerce solutions built for performance, security, and seamless shopping experiences."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }, index) => (
            <MotionDiv
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="group p-6 rounded-2xl border border-border bg-card hover:shadow-xl hover:shadow-accent/5 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <Icon size={22} className="text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-base mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
