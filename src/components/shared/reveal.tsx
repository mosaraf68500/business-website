"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  /** Initial vertical offset in px (the original site mostly uses 20–30). */
  y?: number;
  /** Initial horizontal offset in px. */
  x?: number;
  delay?: number;
  duration?: number;
}

/**
 * The fade/slide-in-on-scroll pattern used throughout the site:
 * `initial={{opacity:0,y}} whileInView={{opacity:1,y:0}} viewport={{once:true}}`.
 */
export function Reveal({ children, y = 30, x = 0, delay = 0, duration = 0.5, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
