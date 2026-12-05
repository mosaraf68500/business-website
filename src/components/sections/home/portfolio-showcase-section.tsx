import { getPortfolioProjects } from "@/data/portfolio";

import { PortfolioShowcase, type PortfolioShowcaseItem } from "./portfolio-showcase";

/** Number of projects featured on the home page (matches the original `.limit(6)`). */
const FEATURED_LIMIT = 6;

/** Loads the featured projects on the server and hands them to the interactive showcase. */
export async function PortfolioShowcaseSection() {
  const projects = await getPortfolioProjects();
  const featured: PortfolioShowcaseItem[] = projects
    .slice(0, FEATURED_LIMIT)
    .map(({ slug, title, category, description, color, imageUrl, tags, client }) => ({
      slug,
      title,
      category,
      description,
      color,
      imageUrl,
      tags,
      client,
    }));

  return <PortfolioShowcase projects={featured} />;
}
