import type { LucideIcon } from "lucide-react";

/**
 * Content models for the six `/services/*` pages. Every page is composed of
 * the same building blocks (`@/components/sections/services`), so the
 * per-page differences live entirely in these typed content objects.
 */

export interface ServicePageMeta {
  title: string;
  description: string;
  keywords: string;
  path: string;
}

/** Eyebrow pill + two-tone heading ("Plain text <accent>highlight</accent>") + optional lead. */
export interface ServiceHeadingContent {
  badge: string;
  title: string;
  highlight: string;
  description?: string;
}

export interface ServiceLink {
  label: string;
  href: string;
}

export interface ServiceHeroBadge {
  value: string;
  label: string;
}

export interface ServiceHeroContent {
  /** Small pill above the H1. */
  eyebrow: { icon: LucideIcon; label: string; tone: "accent" | "primary" };
  title: string;
  highlight: string;
  description: string;
  primaryCta: ServiceLink;
  secondaryCta: ServiceLink;
  /** Check-marked one-liners under the CTAs. */
  highlights: string[];
  image: { src: string; alt: string };
  /** Floating cards on the hero image: [top-right (accent), bottom-left (primary)]. */
  floatingBadges: [ServiceHeroBadge, ServiceHeroBadge];
  /**
   * Position + colour classes of the two blurred background glows
   * (top-large, bottom-small), e.g. `"left-1/4 bg-accent/5"`.
   */
  glows: { top: string; bottom: string };
}

export interface ServiceStat {
  value: string;
  label: string;
}

export interface IconCardItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ProcessStepItem extends IconCardItem {
  step: string;
}

export interface LogoItem {
  name: string;
  /** Image URL (data URI or `/images/tech/*`). */
  icon: string;
}

export interface DeliverableItem {
  title: string;
  description: string;
  /** When set, renders the "format" card variant (video page) with a clock + duration line. */
  duration?: string;
}

export interface ServiceCtaContent {
  title: string;
  description: string;
  primaryLabel: string;
}

export interface TechStackItem {
  name: string;
  category: string;
  icon: string;
}

export interface IconCardSection {
  heading: ServiceHeadingContent;
  items: IconCardItem[];
}

export interface WhyUsSection {
  /** Photo URL, or `visual` for an on-brand remote-work illustration. */
  image?: string;
  visual?: "call" | "globe" | "board";
  items: IconCardItem[];
}

export interface LogoSection {
  heading: ServiceHeadingContent;
  items: LogoItem[];
}

export interface DeliverablesSection {
  heading: ServiceHeadingContent;
  items: DeliverableItem[];
}

export interface ProcessSection {
  heading: ServiceHeadingContent;
  steps: ProcessStepItem[];
}

export interface TechStackSection {
  heading: ServiceHeadingContent;
  categories: string[];
  items: TechStackItem[];
}

/**
 * Full content of a service page. Optional sections only exist on some pages;
 * declare page objects with `satisfies ServicePageContent` so the inferred
 * type keeps track of which ones are present.
 */
export interface ServicePageContent {
  meta: ServicePageMeta;
  hero: ServiceHeroContent;
  stats?: ServiceStat[];
  offerings: IconCardSection;
  deliverables?: DeliverablesSection;
  whyUs: WhyUsSection;
  techStack?: TechStackSection;
  tools?: LogoSection;
  /** Advertising platforms logo grid (digital marketing). */
  platforms?: LogoSection;
  process: ProcessSection;
  cta: ServiceCtaContent;
}
