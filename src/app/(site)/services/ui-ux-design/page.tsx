import {
  ServiceCta,
  ServiceHero,
  ServiceOfferings,
  ServiceProcess,
  ServiceStats,
  ServiceTools,
  ServiceWhyUs,
} from "@/components/sections/services";
import { uiUxDesignPage as page } from "@/data/services/ui-ux-design";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata(page.meta);

export default function UiUxDesignPage() {
  return (
    <>
      <ServiceHero {...page.hero} />
      <ServiceStats stats={page.stats} />
      <ServiceOfferings {...page.offerings} />
      <ServiceWhyUs {...page.whyUs} />
      <ServiceTools {...page.tools} columns={3} />
      <ServiceProcess {...page.process} muted />
      <ServiceCta {...page.cta} />
    </>
  );
}
