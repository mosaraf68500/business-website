import { PortfolioCTA } from "@/components/sections/portfolio/portfolio-cta";
import { PortfolioGrid } from "@/components/sections/portfolio/portfolio-grid";
import { PortfolioHero } from "@/components/sections/portfolio/portfolio-hero";
import { PortfolioProcess } from "@/components/sections/portfolio/portfolio-process";
import { PortfolioStats } from "@/components/sections/portfolio/portfolio-stats";
import { PortfolioTestimonials } from "@/components/sections/portfolio/portfolio-testimonials";
import { getPortfolioProjects } from "@/data/portfolio";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Portfolio — Our Work & Case Studies",
  description:
    "Explore MS Web Solution's portfolio of web development, software, UI/UX design, and digital marketing projects. See real results from real clients.",
  path: "/portfolio",
  keywords: "portfolio, web development projects, software projects, case studies, MS Web Solution work",
});

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();

  return (
    <>
      <PortfolioHero />
      <PortfolioGrid projects={projects} />
      <PortfolioProcess />
      <PortfolioTestimonials projects={projects} />
      <PortfolioStats />
      <PortfolioCTA />
    </>
  );
}
