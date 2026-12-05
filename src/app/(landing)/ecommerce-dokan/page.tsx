import { DokanCountdownBar } from "@/components/sections/dokan/countdown-bar";
import { DokanExitIntentPopup } from "@/components/sections/dokan/exit-intent-popup";
import { DokanFaq } from "@/components/sections/dokan/faq";
import { DokanFeatures } from "@/components/sections/dokan/features";
import { DokanFinalCTA } from "@/components/sections/dokan/final-cta";
import { DokanFloatingWhatsApp } from "@/components/sections/dokan/floating-whatsapp";
import { DokanFooter } from "@/components/sections/dokan/footer";
import { DokanHero } from "@/components/sections/dokan/hero";
import { DokanPackages } from "@/components/sections/dokan/packages";
import { DokanProcess } from "@/components/sections/dokan/process";
import { DokanPromoBar } from "@/components/sections/dokan/promo-bar";
import { DokanRecentOrderToast } from "@/components/sections/dokan/recent-order-toast";
import { DokanTemplates } from "@/components/sections/dokan/templates";
import { DokanTestimonials } from "@/components/sections/dokan/testimonials";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "ই-কমার্স দোকান ওয়েবসাইট - রেডিমেড টেমপ্লেট ও কম দামে অনলাইন শপ",
  description:
    "মাত্র ৩,৯৯৯ টাকা থেকে শুরু! রেডিমেড ই-কমার্স ওয়েবসাইট টেমপ্লেট, বিকাশ-নগদ পেমেন্ট, কুরিয়ার ইন্টিগ্রেশন সহ সম্পূর্ণ অনলাইন দোকান।",
  path: "/ecommerce-dokan",
  keywords:
    "ই-কমার্স ওয়েবসাইট বাংলাদেশ, অনলাইন দোকান, ecommerce website BD, dokan website, online shop bangladesh",
});

/**
 * Bangla eCommerce landing page (ad traffic). Rendered without the site
 * Navbar/Footer; has its own promo bars, footer and floating WhatsApp button.
 */
export default function EcommerceDokanPage() {
  return (
    <div className="dokan-page min-h-screen bg-background text-foreground" dir="ltr">
      <DokanPromoBar />
      <DokanCountdownBar />
      <main>
        <DokanHero />
        <DokanFeatures />
        <DokanTemplates />
        <DokanPackages />
        <DokanProcess />
        <DokanTestimonials />
        <DokanFaq />
        <DokanFinalCTA />
      </main>
      <DokanFooter />
      <DokanFloatingWhatsApp />
      <DokanRecentOrderToast />
      <DokanExitIntentPopup />
    </div>
  );
}
