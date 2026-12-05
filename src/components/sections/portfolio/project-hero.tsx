import Link from "next/link";
import { Calendar, Clock, ExternalLink, User, ZoomIn, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types/content";

import { DottedBackground } from "./dotted-background";
import { LightboxTrigger } from "./project-lightbox";
import { projectGradient } from "./utils";

const PLACEHOLDER_LINES = ["bg-white/30 w-3/4", "bg-white/20 w-1/2", "bg-white/25 w-5/6", "bg-white/15 w-2/3"];
const PLACEHOLDER_BARS = [35, 55, 40, 70, 50, 80, 60, 90];

function MetaCard({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value?: string }) {
  return (
    <div className="p-3 rounded-xl border border-border bg-card">
      <Icon size={16} className="text-accent mb-1.5" />
      <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  );
}

/** Breadcrumb, project summary/meta and the zoomable cover image. Must be inside `<ProjectLightbox>`. */
export function ProjectHero({ project }: { project: PortfolioProject }) {
  const { title, category, year, description, client, duration, tags, link, imageUrl, color } = project;

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 lg:pt-40 lg:pb-24">
      <DottedBackground>
        <div className="absolute top-20 left-1/2 w-[500px] lg:w-[800px] h-[500px] lg:h-[800px] bg-accent/5 rounded-full blur-[120px] -translate-x-1/2" />
      </DottedBackground>
      <div className="container mx-auto">
        <MotionDiv
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
        >
          <Link href="/portfolio" className="hover:text-accent transition-colors">
            Portfolio
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{title}</span>
        </MotionDiv>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <MotionDiv initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                {category}
              </span>
              <span className="text-sm text-muted-foreground">{year}</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] mb-5">{title}</h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">{description}</p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <MetaCard icon={User} label="Client" value={client} />
              <MetaCard icon={Clock} label="Duration" value={duration} />
              <MetaCard icon={Calendar} label="Year" value={year} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-lg bg-muted text-xs font-medium text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
            {link && (
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl gap-2 mt-6">
                <a href={link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} />
                  View Live Site
                </a>
              </Button>
            )}
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative group"
          >
            <div className="absolute -inset-[1px] rounded-2xl border border-border" />
            <LightboxTrigger
              src={imageUrl}
              className={cn(
                "relative aspect-[4/3] rounded-2xl overflow-hidden",
                imageUrl ? "cursor-zoom-in" : `bg-gradient-to-br ${projectGradient(color, 0)} cursor-default`,
              )}
            >
              {imageUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt={`Preview of the ${title} project`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/0 group-hover:bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                      <ZoomIn size={20} className="text-foreground" />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                    <div className="space-y-3 w-full max-w-xs opacity-40">
                      {PLACEHOLDER_LINES.map((line) => (
                        <div key={line} className={cn("h-3 rounded-full", line)} />
                      ))}
                    </div>
                    <div className="flex items-end gap-2 mt-8 h-24">
                      {PLACEHOLDER_BARS.map((height, i) => (
                        <MotionDiv
                          key={i}
                          className="w-5 bg-white/25 rounded-t-sm"
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ExternalLink size={16} className="text-white" />
                    </div>
                  </div>
                </>
              )}
            </LightboxTrigger>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
