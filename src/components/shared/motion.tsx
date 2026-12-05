"use client";

/**
 * Client-side re-exports of framer-motion so that Server Components can render
 * animated elements (e.g. `<MotionDiv whileInView={...} />`) without becoming
 * client components themselves.
 */
import { AnimatePresence, motion } from "framer-motion";

export const MotionDiv = motion.div;
export const MotionSection = motion.section;
export const MotionSpan = motion.span;
export const MotionH1 = motion.h1;
export const MotionH2 = motion.h2;
export const MotionP = motion.p;
export const MotionLi = motion.li;
export const MotionButton = motion.button;
export const MotionImg = motion.img;
export { AnimatePresence };
