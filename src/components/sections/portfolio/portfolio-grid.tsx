"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { PortfolioProject } from "@/types/content";
import { cn } from "@/lib/utils";

import { ProjectCard } from "./project-card";

const PAGE_SIZE = 6;
const ALL = "All";

const pageButtonBase =
  "px-4 py-2 rounded-lg text-sm font-medium border border-border bg-card text-muted-foreground hover:text-foreground hover:border-accent/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed";

/** Filterable, paginated project grid. Categories are derived from the data. */
export function PortfolioGrid({ projects }: { projects: PortfolioProject[] }) {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [page, setPage] = useState(1);

  const categories = useMemo(() => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);

  const filtered = activeCategory === ALL ? projects : projects.filter((p) => p.category === activeCategory);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const selectCategory = (category: string) => {
    setActiveCategory(category);
    setPage(1);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => selectCategory(category)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
                activeCategory === category
                  ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-accent/30",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.p
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-muted-foreground mb-8 text-center"
        >
          Showing <span className="font-semibold text-foreground">{visible.length}</span> of{" "}
          <span className="font-semibold text-foreground">{filtered.length}</span> project
          {filtered.length !== 1 ? "s" : ""}
          {activeCategory !== ALL && (
            <>
              {" "}
              in <span className="font-semibold text-accent">{activeCategory}</span>
            </>
          )}
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className={pageButtonBase}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={cn(
                  "w-11 h-11 rounded-lg text-sm font-semibold transition-all duration-300",
                  page === n
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground hover:border-accent/30",
                )}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className={pageButtonBase}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
