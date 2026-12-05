import Link from "next/link";

import { MotionDiv } from "@/components/shared/motion";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types/content";

import { SectionHeader } from "./section-header";
import { projectGradient } from "./utils";

/** Up to three projects from the same category. Renders nothing when empty. */
export function RelatedProjects({ projects }: { projects: PortfolioProject[] }) {
  if (projects.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <SectionHeader className="mb-10" title="Related " highlight="Projects" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <MotionDiv
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group block rounded-2xl overflow-hidden border border-border bg-card hover:shadow-xl transition-shadow"
              >
                <div
                  className={cn(
                    "aspect-[16/10] relative",
                    !project.imageUrl && `bg-gradient-to-br ${projectGradient(project.color, i)}`,
                  )}
                >
                  {project.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.imageUrl}
                      alt={`Preview of the ${project.title} project`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-lg group-hover:text-accent transition-colors mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                </div>
              </Link>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
