"use client";

import { motion } from "framer-motion";

import { useOpenLightbox } from "./project-lightbox";
import { SectionHeader } from "./section-header";

export function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  const openAt = useOpenLightbox();
  if (images.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <SectionHeader className="mb-10" badge="Gallery" title="Project " highlight="Screenshots" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group cursor-zoom-in overflow-hidden rounded-xl border border-border"
              onClick={() => openAt(src)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${title} screenshot ${i + 1}`}
                className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
