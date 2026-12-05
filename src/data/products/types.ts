import type { LucideIcon } from "lucide-react";

import type {
  ProductFeature,
  ProductHeroFloatingBadge,
  ProductProcessStep,
  ProductStat,
} from "@/components/sections/product";
import type { PricingPeriodStyle } from "@/components/shared/pricing-section";
import type { PricingProduct } from "@/types/content";

interface SectionCopy {
  badge: string;
  title: string;
  highlight: string;
  description: string;
}

/** Everything needed to render a product page with `ProductPageTemplate`. */
export interface ProductPageContent {
  slug: PricingProduct;
  meta: { title: string; description: string; keywords: string };
  hero: {
    tone: "primary" | "accent";
    badgeIcon: LucideIcon;
    badge: string;
    title: string;
    highlight: string;
    description: string;
    primaryCta: { label: string; href: string };
    highlights: string[];
    image: string;
    imageAlt: string;
    floatingBadges: [ProductHeroFloatingBadge, ProductHeroFloatingBadge];
  };
  stats: ProductStat[];
  features: SectionCopy & { items: ProductFeature[] };
  advantages: SectionCopy & { items: ProductFeature[] };
  pricing: {
    title: string;
    highlight: string;
    description: string;
    periodStyle?: PricingPeriodStyle;
    cta?: { label: string; href: string };
  };
  process: SectionCopy & { steps: ProductProcessStep[] };
  cta: { title: string; description: string };
}
