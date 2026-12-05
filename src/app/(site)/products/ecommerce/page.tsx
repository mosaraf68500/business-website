import { EcommerceCTA } from "@/components/sections/ecommerce/cta";
import { EcommerceFeatures } from "@/components/sections/ecommerce/features";
import { EcommerceHero } from "@/components/sections/ecommerce/hero";
import { EcommerceIncluded } from "@/components/sections/ecommerce/included";
import { EcommerceProcess } from "@/components/sections/ecommerce/process";
import { EcommerceStats } from "@/components/sections/ecommerce/stats";
import { PricingSection } from "@/components/shared/pricing-section";
import { getPricingPlans } from "@/data/pricing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "eCommerce Website Development",
  description:
    "Custom eCommerce website development with payment integration, inventory management, and SEO — starting at $499. Build your online store today.",
  path: "/products/ecommerce",
  keywords: "eCommerce website, online store, Shopify, WooCommerce, payment integration, eCommerce development",
});

export default async function EcommercePage() {
  const plans = await getPricingPlans("ecommerce");

  return (
    <>
      <EcommerceHero />
      <EcommerceStats />
      <EcommerceFeatures />
      <EcommerceIncluded />
      <PricingSection plans={plans} />
      <EcommerceProcess />
      <EcommerceCTA />
    </>
  );
}
