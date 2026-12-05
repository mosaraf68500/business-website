"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { cn } from "@/lib/utils";

interface LightboxContextValue {
  images: string[];
  open: (index: number) => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

/** Returns a function that opens the surrounding lightbox at the given image URL (no-op when empty). */
export function useOpenLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useOpenLightbox must be used inside <ProjectLightbox>");
  const { images, open } = ctx;
  return useCallback(
    (src: string | undefined) => {
      if (src) open(Math.max(0, images.indexOf(src)));
    },
    [images, open],
  );
}

const navButtonClass =
  "absolute w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10";

interface ProjectLightboxProps {
  /** All zoomable images (cover first, then gallery). */
  images: string[];
  /** Used for the image alt text. */
  title: string;
  children: ReactNode;
}

/** Provides a full-screen image viewer to any `<LightboxTrigger>` rendered inside it. */
export function ProjectLightbox({ images, title, children }: ProjectLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const count = images.length;

  const open = useCallback((i: number) => {
    setIndex(i);
    setIsOpen(true);
  }, []);
  const close = () => setIsOpen(false);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  // Keyboard support (not in the original, but harmless): Esc / ← / →.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
      else if (e.key === "ArrowLeft" && count > 1) prev();
      else if (e.key === "ArrowRight" && count > 1) next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, count, prev, next]);

  const value = useMemo(() => ({ images, open }), [images, open]);

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {isOpen && count > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={close}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className={cn(navButtonClass, "top-4 right-4 sm:top-6 sm:right-6")}
            >
              <X size={20} className="text-white" />
            </button>
            {count > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  className={cn(navButtonClass, "left-3 sm:left-6")}
                >
                  <ChevronLeft size={20} className="text-white" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  className={cn(navButtonClass, "right-3 sm:right-6")}
                >
                  <ChevronRight size={20} className="text-white" />
                </button>
              </>
            )}
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[index]}
                alt={`${title} — ${index + 1} of ${count}`}
                className="relative w-full h-auto max-h-[85vh] object-contain rounded-xl"
              />
              {count > 1 && (
                <p className="text-center text-white/60 text-sm mt-4">
                  {index + 1} / {count}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}

interface LightboxTriggerProps {
  /** Image URL to open (looked up in the lightbox's image list). */
  src?: string;
  className?: string;
  children: ReactNode;
}

/** Clickable wrapper that opens the surrounding lightbox at `src`. Inert when `src` is empty. */
export function LightboxTrigger({ src, className, children }: LightboxTriggerProps) {
  const openAt = useOpenLightbox();
  return (
    <div className={className} onClick={() => openAt(src)}>
      {children}
    </div>
  );
}
