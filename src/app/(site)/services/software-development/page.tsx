import {
  ServiceCta,
  ServiceHero,
  ServiceOfferings,
  ServiceProcess,
  ServiceStats,
  ServiceTools,
  ServiceWhyUs,
} from "@/components/sections/services";
import { softwareDevelopmentPage as page } from "@/data/services/software-development";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata(page.meta);

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <ServiceHero {...page.hero} />
      <ServiceStats stats={page.stats} />
      <ServiceOfferings {...page.offerings} />
      <ServiceWhyUs {...page.whyUs} />
      <ServiceTools {...page.tools} columns={4} />
      <ServiceProcess {...page.process} muted />
      <ServiceCta {...page.cta} />
    </>
  );
}
