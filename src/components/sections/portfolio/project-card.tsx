import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import type { PortfolioProject } from "@/types/content";
import { cn } from "@/lib/utils";

import { projectGradient } from "./utils";

const PLACEHOLDER_BARS = [30, 50, 40, 65, 45];

interface ProjectCardProps {
  project: PortfolioProject;
  /** Position in the current list – picks the fallback gradient. */
  index: number;
}

/** Portfolio grid card: image (or gradient mock-up), title, description and tags. */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const { slug, title, category, description, color, imageUrl, tags, year } = project;

  return (
    <Link
      href={`/portfolio/${slug}`}
      className="group block relative rounded-2xl overflow-hidden cursor-pointer border border-border/50 bg-card"
    >
      <div className={cn("relative aspect-[16/10]", !imageUrl && `bg-gradient-to-br ${projectGradient(color, index)}`)}>
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={`Preview of the ${title} project`} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <>
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                {category}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium">
                {year}
              </span>
            </div>
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <ExternalLink size={14} className="text-white" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-end gap-2">
              <div className="flex-1 space-y-1.5 opacity-40">
                <div className="h-2 bg-white/30 rounded-full w-3/4" />
                <div className="h-2 bg-white/20 rounded-full w-1/2" />
              </div>
              <div className="flex gap-1">
                {PLACEHOLDER_BARS.map((height, i) => (
                  <div key={i} className="w-2 bg-white/25 rounded-t-sm" style={{ height: `${height}px` }} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-muted text-xs font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <ArrowUpRight
            size={16}
            className="text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0"
          />
        </div>
      </div>
    </Link>
  );
}
