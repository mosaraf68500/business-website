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
import { videoEditingPage as page } from "@/data/services/video-editing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata(page.meta);

export default function VideoEditingPage() {
  return (
    <>
      <ServiceHero {...page.hero} />
      <ServiceStats stats={page.stats} />
      <ServiceOfferings {...page.offerings} />
      <ServiceDeliverables {...page.deliverables} />
      <ServiceWhyUs {...page.whyUs} />
      <ServiceTools {...page.tools} columns={3} variant="inline" muted />
      <ServiceProcess {...page.process} />
      <ServiceCta {...page.cta} />
    </>
  );
}
