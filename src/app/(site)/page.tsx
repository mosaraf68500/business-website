import {
  HeroSection,
  PortfolioShowcaseSection,
  ProductsSection,
  ServicesSection,
  StatsSection,
  TestimonialsSection,
  WhyChooseUsSection,
} from "@/components/sections/home";
import { CTASection } from "@/components/shared/cta-section";
import { TechStackSection } from "@/components/shared/tech-stack-section";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Web Development, Software & Digital Marketing Agency",
  description:
    "MS Web Solution is a full-service IT agency offering web development, software development, UI/UX design, digital marketing, graphics design, video editing, eCommerce, custom coded websites, landing pages, eCommerce SaaS, and AI chatbot solutions — fully remote, serving clients worldwide.",
  path: "/",
  keywords:
    "web development, software development, digital marketing, UI/UX design, graphics design, video editing, remote IT agency, eCommerce, custom website, landing page, eCommerce SaaS, AI chatbot",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <TechStackSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <PortfolioShowcaseSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
