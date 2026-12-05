"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

import type { LegalSection } from "./types";

/** Sticky "On this page" table of contents (scroll-spy) plus the numbered legal sections. */
export function LegalContent({ sections }: { sections: LegalSection[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-100px 0px -60% 0px", threshold: 0.1 },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex gap-12 max-w-5xl mx-auto">
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <nav className="sticky top-28 space-y-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">On this page</p>
            {sections.map(({ id, title }) => {
              const isActive = activeId === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={cn(
                    "flex items-center gap-1.5 text-sm py-1.5 px-2 rounded-md transition-all",
                    isActive
                      ? "text-primary font-medium bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  )}
                >
                  <ChevronRight size={12} className={isActive ? "opacity-100" : "opacity-0"} />
                  <span className="truncate">{title}</span>
                </a>
              );
            })}
          </nav>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="space-y-10">
            {sections.map(({ id, title, content }, i) => (
              <motion.section
                key={id}
                id={id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="scroll-mt-28"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-accent/10 text-accent text-xs font-bold">
                    {i + 1}
                  </span>
                  <h2 className="font-heading text-xl font-semibold text-foreground">{title}</h2>
                </div>
                <div className="pl-10 text-foreground/75 leading-relaxed space-y-3 text-[0.925rem]">{content}</div>
                {i < sections.length - 1 && <div className="border-b border-border/50 mt-10" />}
              </motion.section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
