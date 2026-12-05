import {
  ServiceCta,
  ServiceDeliverables,
  ServiceHero,
  ServiceOfferings,
  ServiceProcess,
  ServiceStats,
  ServiceTools,
  ServiceWhyUs,
} from "@/components/sections/services";
import { graphicsDesignPage as page } from "@/data/services/graphics-design";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata(page.meta);

export default function GraphicsDesignPage() {
  return (
    <>
      <ServiceHero {...page.hero} />
      <ServiceStats stats={page.stats} />
      <ServiceOfferings {...page.offerings} />
      <ServiceDeliverables {...page.deliverables} />
      <ServiceWhyUs {...page.whyUs} />
      <ServiceTools {...page.tools} columns={4} muted />
      <ServiceProcess {...page.process} />
      <ServiceCta {...page.cta} />
    </>
  );
}
