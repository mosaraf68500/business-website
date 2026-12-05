import {
  ServiceCta,
  ServiceHero,
  ServiceOfferings,
  ServiceProcess,
  ServiceStats,
  ServiceTools,
  ServiceWhyUs,
} from "@/components/sections/services";
import { digitalMarketingPage as page } from "@/data/services/digital-marketing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata(page.meta);

export default function DigitalMarketingPage() {
  return (
    <>
      <ServiceHero {...page.hero} />
      <ServiceStats stats={page.stats} />
      <ServiceOfferings {...page.offerings} />
      <ServiceTools {...page.platforms} columns={4} variant="compact" muted />
      <ServiceWhyUs {...page.whyUs} />
      <ServiceProcess {...page.process} muted />
      <ServiceCta {...page.cta} />
    </>
  );
}
