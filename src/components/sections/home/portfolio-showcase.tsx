"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { resolveGradient as projectGradient } from "@/lib/gradients";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types/content";


const ALL = "All";

/** The subset of project fields the showcase card needs (keeps the client payload small). */
export type PortfolioShowcaseItem = Pick<
  PortfolioProject,
  "slug" | "title" | "category" | "description" | "color" | "imageUrl" | "tags" | "client"
>;

/** Filterable grid of featured projects ("Selected Work"). */
export function PortfolioShowcase({ projects }: { projects: PortfolioShowcaseItem[] }) {
  const [active, setActive] = useState(ALL);
  const categories = useMemo(() => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const visible = active === ALL ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-5 border border-accent/10"
          >
            Selected Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5"
          >
            Projects That <span className="text-accent">Deliver Results</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Real solutions for real businesses. Each project is crafted with precision, strategy, and a relentless focus
            on outcomes.
          </motion.p>
        </div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                active === category
                  ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20"
                  : "bg-card border border-border/60 text-muted-foreground hover:text-foreground hover:border-accent/30",
              )}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group relative rounded-2xl overflow-hidden block h-full border border-border/50 bg-card hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5 transition-all duration-500"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {project.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.imageUrl}
                        alt={`Preview of the ${project.title} project`}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className={cn("absolute inset-0 bg-gradient-to-br", projectGradient(project.color, i))} />
                    )}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wide border border-white/10">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight size={16} className="text-white" />
                    </div>
                  </div>
                  <div className="p-5">
                    {project.client && (
                      <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-1.5">
                        {project.client}
                      </p>
                    )}
                    <h3 className="font-heading font-bold text-lg text-foreground mb-1.5 group-hover:text-accent transition-colors duration-300 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-3">
                      {project.description}
                    </p>
                    {project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium border border-border/50"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground/60 text-xs font-medium">
                            +{project.tags.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-accent text-accent bg-transparent hover:bg-accent hover:text-accent-foreground rounded-full px-8 h-12 group font-semibold"
          >
            <Link href="/portfolio">
              Explore All Projects
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
