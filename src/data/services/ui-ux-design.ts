import {
  Accessibility,
  Eye,
  Heart,
  Layers,
  LayoutGrid,
  Lightbulb,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  PenTool,
  Rocket,
  Search,
  Smartphone,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

import { techIcons } from "@/data/tech-icons";
import type { ServicePageContent } from "./types";

const PROCESS_IMAGE = "/images/uiux-process.jpg";

export const uiUxDesignPage = {
  meta: {
    title: "UI/UX Design Services",
    description:
      "User-centric UI/UX design services — wireframing, prototyping, user research, and design systems that create intuitive, beautiful digital experiences.",
    path: "/services/ui-ux-design",
    keywords: "UI/UX design, user experience, user interface, wireframing, prototyping, Figma",
  },
  hero: {
    eyebrow: { icon: Palette, label: "UI/UX Design", tone: "primary" },
    title: "Design That Users",
    highlight: "Love & Trust",
    description:
      "We create intuitive, beautiful interfaces backed by deep user research. From wireframes to polished prototypes — designs that delight users and drive business results.",
    primaryCta: { label: "Start Your Project", href: "/book-call" },
    secondaryCta: { label: "View Our Work", href: "/portfolio" },
    highlights: ["Figma Experts", "User-Centered", "Dev-Ready Files"],
    image: { src: "/images/hero-uiux.jpg", alt: "UI/UX Design" },
    floatingBadges: [
      { value: "UX", label: "Research" },
      { value: "Figma", label: "Expert" },
    ],
    glows: { top: "right-1/4 bg-primary/5", bottom: "left-0 bg-accent/5" },
  },
  stats: [
    { value: "Figma", label: "Design Files" },
    { value: "Clickable", label: "Prototypes" },
    { value: "Mobile", label: "First Approach" },
    { value: "Dev-Ready", label: "Handoff" },
  ],
  offerings: {
    heading: {
      badge: "What We Offer",
      title: "Our Design",
      highlight: "Services",
      description:
        "End-to-end UI/UX design services that transform ideas into intuitive, engaging digital experiences.",
    },
    items: [
      {
        icon: PenTool,
        title: "UI Design",
        desc: "Pixel-perfect interfaces with consistent design systems, typography, and color palettes that reflect your brand identity.",
      },
      {
        icon: Users,
        title: "UX Research",
        desc: "Data-driven user research including interviews, surveys, heatmaps, and usability testing to inform every design decision.",
      },
      {
        icon: LayoutGrid,
        title: "Wireframing",
        desc: "Low and high-fidelity wireframes that map out user flows, information architecture, and page layouts before visual design.",
      },
      {
        icon: MousePointerClick,
        title: "Interactive Prototyping",
        desc: "Clickable, interactive prototypes that simulate the real user experience for testing and stakeholder presentations.",
      },
      {
        icon: MonitorSmartphone,
        title: "Responsive Design",
        desc: "Designs that adapt seamlessly across all screen sizes — mobile, tablet, and desktop — ensuring consistent experiences.",
      },
      {
        icon: Sparkles,
        title: "Design Systems",
        desc: "Scalable component libraries and style guides that ensure consistency and accelerate future development cycles.",
      },
    ],
  },
  whyUs: {
    image: PROCESS_IMAGE,
    items: [
      {
        icon: Eye,
        title: "Visual Excellence",
        desc: "Every pixel is crafted with precision to create stunning, modern interfaces that captivate users.",
      },
      {
        icon: Accessibility,
        title: "Accessibility First",
        desc: "WCAG-compliant designs ensuring your product is usable by everyone, regardless of ability.",
      },
      {
        icon: Target,
        title: "Conversion Focused",
        desc: "Strategic placement of CTAs, forms, and content that maximize engagement and conversions.",
      },
      {
        icon: Smartphone,
        title: "Mobile-First",
        desc: "Designs built for mobile first, then scaled up — ensuring the best experience on every device.",
      },
      {
        icon: Heart,
        title: "User-Centric",
        desc: "Every decision backed by user research, empathy maps, and real user feedback loops.",
      },
      {
        icon: Lightbulb,
        title: "Innovation Driven",
        desc: "Staying ahead with the latest design trends, micro-interactions, and motion design patterns.",
      },
    ],
  },
  tools: {
    heading: {
      badge: "Tools",
      title: "Tools We",
      highlight: "Master",
      description: "Industry-leading design tools that enable us to deliver world-class results efficiently.",
    },
    items: [
      { name: "Figma", icon: techIcons.figma },
      { name: "Sketch", icon: techIcons.sketch },
      { name: "Adobe XD", icon: techIcons.adobeXd },
      { name: "Illustrator", icon: techIcons.illustrator },
      { name: "Photoshop", icon: techIcons.photoshop },
      { name: "Canva", icon: techIcons.canva },
    ],
  },
  process: {
    heading: {
      badge: "Our Process",
      title: "From Research to",
      highlight: "Handoff",
      description: "A structured, collaborative design process that ensures quality and alignment at every stage.",
    },
    steps: [
      {
        step: "01",
        icon: Search,
        title: "Research & Discovery",
        desc: "Deep dive into your users, competitors, and business goals through interviews, analytics, and market research.",
      },
      {
        step: "02",
        icon: Layers,
        title: "Wireframes & Architecture",
        desc: "Structuring the user flow and information architecture with detailed wireframes and sitemaps.",
      },
      {
        step: "03",
        icon: Palette,
        title: "Visual Design",
        desc: "Crafting the visual identity with mood boards, UI mockups, and a complete design system.",
      },
      {
        step: "04",
        icon: Rocket,
        title: "Prototype & Handoff",
        desc: "Interactive prototypes for testing, followed by pixel-perfect developer handoff with specs and assets.",
      },
    ],
  },
  cta: {
    title: "Ready to Elevate Your User Experience?",
    description: "Let's design an experience your users will love. Get a free design consultation today.",
    primaryLabel: "Book a Free Call",
  },
} satisfies ServicePageContent;
