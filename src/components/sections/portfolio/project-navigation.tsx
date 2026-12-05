import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { PortfolioProject } from "@/types/content";

type NavProject = Pick<PortfolioProject, "slug" | "title">;

interface ProjectNavigationProps {
  previous?: NavProject;
  next?: NavProject;
}

/** Previous / next project links at the bottom of a case study. */
export function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          {previous ? (
            <Link
              href={`/portfolio/${previous.slug}`}
              className="group flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              <div>
                <p className="text-xs uppercase tracking-wider">Previous</p>
                <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                  {previous.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/portfolio/${next.slug}`}
              className="group flex items-center gap-3 text-right text-muted-foreground hover:text-accent transition-colors"
            >
              <div>
                <p className="text-xs uppercase tracking-wider">Next</p>
                <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                  {next.title}
                </p>
              </div>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </section>
  );
}
