import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCaseStudy } from "@/components/sections/portfolio/project-case-study";
import { ProjectGallery } from "@/components/sections/portfolio/project-gallery";
import { ProjectHero } from "@/components/sections/portfolio/project-hero";
import { ProjectLightbox } from "@/components/sections/portfolio/project-lightbox";
import { ProjectNavigation } from "@/components/sections/portfolio/project-navigation";
import { ProjectResults } from "@/components/sections/portfolio/project-results";
import { ProjectTestimonial } from "@/components/sections/portfolio/project-testimonial";
import { RelatedProjects } from "@/components/sections/portfolio/related-projects";
import { CTASection } from "@/components/shared/cta-section";
import { getPortfolioProject, getPortfolioProjects } from "@/data/portfolio";
import { createMetadata } from "@/lib/seo";

const MAX_RELATED = 3;

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getPortfolioProjects();
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);
  if (!project) return { title: "Project Not Found" };

  return createMetadata({
    title: `${project.title} — Portfolio`,
    description: `View the ${project.title} project by MS Web Solution — ${project.category} case study.`,
    path: `/portfolio/${project.slug}`,
    keywords: `${project.category}, ${project.title}, MS Web Solution portfolio, case study`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getPortfolioProject(slug), getPortfolioProjects()]);
  if (!project) notFound();

  const position = projects.findIndex((p) => p.slug === slug);
  const previous = position > 0 ? projects[position - 1] : undefined;
  const next = position >= 0 && position < projects.length - 1 ? projects[position + 1] : undefined;
  const related = projects
    .filter((p) => p.category === project.category && p.slug !== project.slug)
    .slice(0, MAX_RELATED);

  const gallery = project.galleryImages ?? [];
  const lightboxImages = [...(project.imageUrl ? [project.imageUrl] : []), ...gallery];

  return (
    <ProjectLightbox images={lightboxImages} title={project.title}>
      <ProjectHero project={project} />
      <ProjectGallery title={project.title} images={gallery} />
      <ProjectCaseStudy challenge={project.challenge} solution={project.solution} />
      <ProjectResults results={project.results ?? []} />
      {project.testimonialQuote && (
        <ProjectTestimonial
          quote={project.testimonialQuote}
          name={project.testimonialName}
          role={project.testimonialRole}
        />
      )}
      <RelatedProjects projects={related} />
      <ProjectNavigation previous={previous} next={next} />
      <CTASection />
    </ProjectLightbox>
  );
}
