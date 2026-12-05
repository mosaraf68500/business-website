import {
  ServiceCta,
  ServiceHero,
  ServiceOfferings,
  ServiceProcess,
  ServiceWhyUs,
  WebTechStack,
} from "@/components/sections/services";
import { webDevelopmentPage as page } from "@/data/services/web-development";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata(page.meta);

export default function WebDevelopmentPage() {
  return (
    <>
      <ServiceHero {...page.hero} />
      <ServiceOfferings {...page.offerings} columns={4} stagger={0.1} muted />
      <ServiceWhyUs {...page.whyUs} density="comfortable" />
      <WebTechStack {...page.techStack} />
      <ServiceProcess {...page.process} />
      <ServiceCta {...page.cta} />
    </>
  );
}
