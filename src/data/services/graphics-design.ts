import {
  Award,
  BookOpen,
  Eye,
  Heart,
  ImageIcon,
  Instagram,
  Layers,
  MessageSquare,
  Palette,
  PenTool,
  Printer,
  Rocket,
  Sparkles,
  Target,
  Type,
  Zap,
} from "lucide-react";

import { techIcons } from "@/data/tech-icons";
import type { ServicePageContent } from "./types";

const WORKSPACE_IMAGE = "/images/graphics-workspace.jpg";

export const graphicsDesignPage = {
  meta: {
    title: "Graphics Design Services",
    description:
      "Professional graphics design services — branding, logos, illustrations, social media creatives, and print design that make your brand stand out.",
    path: "/services/graphics-design",
    keywords: "graphics design, logo design, branding, illustrations, social media design, print design",
  },
  hero: {
    eyebrow: { icon: PenTool, label: "Graphics Design", tone: "accent" },
    title: "Designs That",
    highlight: "Tell Your Story",
    description:
      "From stunning logos to complete brand identities — we create visuals that captivate your audience, build trust, and make your brand unforgettable.",
    primaryCta: { label: "Start Your Project", href: "/book-call" },
    secondaryCta: { label: "View Our Work", href: "/portfolio" },
    highlights: ["Brand Identity", "Social Creatives", "Fast Delivery"],
    image: { src: "/images/hero-graphics.jpg", alt: "Graphics Design" },
    floatingBadges: [
      { value: "Source", label: "Files" },
      { value: "48h", label: "Turnaround" },
    ],
    glows: { top: "left-1/3 bg-accent/5", bottom: "right-1/4 bg-primary/5" },
  },
  stats: [
    { value: "Unlimited", label: "Revisions" },
    { value: "AI · PSD · FIG", label: "Source Files" },
    { value: "100%", label: "Original Work" },
    { value: "48h", label: "Avg. Turnaround" },
  ],
  offerings: {
    heading: {
      badge: "What We Create",
      title: "Our Design",
      highlight: "Services",
      description:
        "Comprehensive graphics design services that cover every visual need of your brand — digital and print.",
    },
    items: [
      {
        icon: Sparkles,
        title: "Logo Design",
        desc: "Unique, memorable logos that capture your brand essence and stand out in any market. From concept to final files.",
      },
      {
        icon: BookOpen,
        title: "Brand Identity",
        desc: "Complete brand kits including color palettes, typography, business cards, letterheads, and brand guidelines.",
      },
      {
        icon: Instagram,
        title: "Social Media Graphics",
        desc: "Scroll-stopping posts, stories, carousels, and ads optimized for every platform — Instagram, Facebook, LinkedIn.",
      },
      {
        icon: Printer,
        title: "Print Design",
        desc: "Professional brochures, flyers, banners, posters, and packaging designs ready for high-quality printing.",
      },
      {
        icon: ImageIcon,
        title: "Illustration",
        desc: "Custom digital illustrations, icons, infographics, and vector art that bring your ideas to life visually.",
      },
      {
        icon: Type,
        title: "Typography & Layout",
        desc: "Expert typographic design for magazines, eBooks, presentations, and marketing collaterals with pixel-perfect layouts.",
      },
    ],
  },
  deliverables: {
    heading: {
      badge: "Deliverables",
      title: "What You",
      highlight: "Receive",
      description: "Organized, professional deliverables ready for immediate use across all your channels.",
    },
    items: [
      { title: "Brand Identity", description: "Logo, Color Palette, Typography, Stationery" },
      { title: "Marketing Materials", description: "Brochures, Flyers, Banners, Posters" },
      { title: "Social Media", description: "Posts, Stories, Carousels, Ad Creatives" },
      { title: "Digital Assets", description: "Icons, Illustrations, Infographics, eBooks" },
    ],
  },
  whyUs: {
    image: WORKSPACE_IMAGE,
    items: [
      {
        icon: Eye,
        title: "Visually Striking",
        desc: "Bold, creative designs that grab attention and leave a lasting impression on your audience.",
      },
      {
        icon: Target,
        title: "Brand Aligned",
        desc: "Every design is crafted to align perfectly with your brand voice, values, and target audience.",
      },
      {
        icon: Zap,
        title: "Fast Turnaround",
        desc: "Quick delivery without compromising quality — most projects delivered within 3-5 business days.",
      },
      {
        icon: Award,
        title: "Premium Quality",
        desc: "Print-ready, high-resolution files in all formats you need — SVG, PNG, PDF, AI, and more.",
      },
      {
        icon: Heart,
        title: "Unlimited Revisions",
        desc: "We iterate until you're 100% satisfied. Your vision is our priority at every step.",
      },
      {
        icon: Layers,
        title: "Consistent Branding",
        desc: "Cohesive visual language across all touchpoints — digital, print, and social media.",
      },
    ],
  },
  tools: {
    heading: { badge: "Tools", title: "Our Creative", highlight: "Arsenal" },
    items: [
      { name: "Adobe Illustrator", icon: techIcons.illustrator },
      { name: "Adobe Photoshop", icon: techIcons.photoshop },
      { name: "Figma", icon: techIcons.figma },
      { name: "Canva Pro", icon: techIcons.canva },
    ],
  },
  process: {
    heading: {
      badge: "Our Process",
      title: "From Brief to",
      highlight: "Brilliance",
      description: "A creative process built on collaboration, iteration, and relentless attention to detail.",
    },
    steps: [
      {
        step: "01",
        icon: MessageSquare,
        title: "Creative Brief",
        desc: "We learn about your brand, audience, goals, and preferences through a detailed creative brief and discovery call.",
      },
      {
        step: "02",
        icon: PenTool,
        title: "Concept & Sketches",
        desc: "Multiple initial concepts and mood boards exploring different creative directions for your approval.",
      },
      {
        step: "03",
        icon: Palette,
        title: "Design & Refine",
        desc: "Polishing the chosen direction with your feedback, fine-tuning colors, typography, and every detail.",
      },
      {
        step: "04",
        icon: Rocket,
        title: "Deliver & Support",
        desc: "Final files delivered in all required formats with a brand guide, plus ongoing support for future needs.",
      },
    ],
  },
  cta: {
    title: "Ready to Elevate Your Brand Visuals?",
    description: "Let's create stunning designs that make your brand shine. Get a free creative consultation today.",
    primaryLabel: "Book a Free Call",
  },
} satisfies ServicePageContent;
