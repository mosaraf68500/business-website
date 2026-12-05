import { PricingSection } from "@/components/shared/pricing-section";
import { getPricingPlans } from "@/data/pricing";
import type { ProductPageContent } from "@/data/products/types";
import { createMetadata } from "@/lib/seo";

import { ProductCTA } from "./product-cta";
import { ProductFeatureGrid } from "./feature-grid";
import { ProductHero } from "./product-hero";
import { ProductProcessSteps } from "./process-steps";
import { ProductSection } from "./product-section";
import { ProductStatsStrip } from "./stats-strip";

/** Builds the page metadata for a product content object. */
export const productMetadata = (content: ProductPageContent) =>
  createMetadata({ ...content.meta, path: `/products/${content.slug}` });

/**
 * Standard product page: hero → stats → features → advantages → pricing →
 * process → CTA. Each product only supplies a `ProductPageContent` object.
 */
export async function ProductPageTemplate({ content }: { content: ProductPageContent }) {
  const plans = await getPricingPlans(content.slug);
  const { hero, stats, features, advantages, pricing, process, cta } = content;

  return (
    <>
      <ProductHero {...hero} />

      <ProductStatsStrip stats={stats} />

      <ProductSection
        badge={features.badge}
        title={features.title}
        highlight={features.highlight}
        description={features.description}
      >
        <ProductFeatureGrid
          items={features.items}
          columns="sm:grid-cols-2 lg:grid-cols-4"
          variant="elevated"
          stagger={0.06}
        />
      </ProductSection>

      <ProductSection
        className="bg-muted/40"
        badge={advantages.badge}
        title={advantages.title}
        highlight={advantages.highlight}
        description={advantages.description}
      >
        <ProductFeatureGrid
          items={advantages.items}
          columns="sm:grid-cols-2 lg:grid-cols-3"
          variant="outlined"
          stagger={0.08}
        />
      </ProductSection>

      <PricingSection
        plans={plans}
        title={pricing.title}
        highlight={pricing.highlight}
        description={pricing.description}
        periodStyle={pricing.periodStyle ?? "plain"}
        cta={pricing.cta}
      />

      <ProductSection
        className="bg-muted/40"
        badge={process.badge}
        title={process.title}
        highlight={process.highlight}
        description={process.description}
      >
        <ProductProcessSteps steps={process.steps} />
      </ProductSection>

      <ProductCTA image={hero.image} title={cta.title} description={cta.description} />
    </>
  );
}
