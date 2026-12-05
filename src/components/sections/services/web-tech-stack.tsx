"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { TechStackSection } from "@/data/services/types";
import { cn } from "@/lib/utils";

import { ServiceSectionHeading } from "./section-heading";

/** Web-development "Our Tech Stack" with Frontend/Backend/Database filter pills. */
export function WebTechStack({ heading, categories, items }: TechStackSection) {
  const [active, setActive] = useState(categories[0]);
  const visible = items.filter((item) => item.category === active);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <ServiceSectionHeading {...heading} spacing="md" />
        <div className="flex justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all",
                active === category
                  ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                  : "bg-card border border-border text-muted-foreground hover:text-accent hover:border-accent/30",
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="text-center p-6 rounded-2xl border border-border bg-card hover:border-accent/30 hover:shadow-md transition-all flex flex-col items-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.icon} alt="" className="w-12 h-12 mb-3" />
                <p className="font-heading font-bold text-base mb-1">{item.name}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.category}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
