import {
  ChartColumn,
  Code,
  Gauge,
  Globe,
  Layers,
  MessageSquare,
  PenTool,
  Rocket,
  Search,
  Settings,
  Shield,
  Smartphone,
  Users,
  Zap,
} from "lucide-react";

import { techIcons } from "@/data/tech-icons";
import type { ServicePageContent } from "./types";


export const webDevelopmentPage = {
  meta: {
    title: "Web Development Services",
    description:
      "Professional web development services — React, Next.js, WordPress, and custom web apps. Fast, responsive, and SEO-optimized websites built by expert developers.",
    path: "/services/web-development",
    keywords: "web development, React, Next.js, WordPress, responsive website, custom web app",
  },

  hero: {
    eyebrow: { icon: Code, label: "Web Development", tone: "accent" },
    title: "Websites That",
    highlight: "Convert & Scale",
    description:
      "We craft high-performance, visually stunning websites using cutting-edge technologies. From landing pages to complex web applications — built to grow with your business.",
    primaryCta: { label: "Start Your Project", href: "/book-call" },
    secondaryCta: { label: "View Our Work", href: "/portfolio" },
    highlights: ["Next.js & React", "SEO-Ready", "Full Code Ownership"],
    image: { src: "/images/hero-webdev.jpg", alt: "Web Development" },
    floatingBadges: [
      { value: "100", label: "Lighthouse" },
      { value: "<1s", label: "Load Time" },
    ],
    glows: { top: "left-1/4 bg-accent/5", bottom: "right-0 bg-primary/5" },
  },

  offerings: {
    heading: {
      badge: "What We Build",
      title: "Web Solutions for",
      highlight: "Every Need",
      description:
        "Whether you need a sleek landing page or a complex enterprise platform, we have the expertise to deliver.",
    },
    items: [
      {
        icon: Globe,
        title: "Corporate Websites",
        desc: "Professional online presence that builds trust and credibility with your audience.",
      },
      {
        icon: ChartColumn,
        title: "E-Commerce Platforms",
        desc: "Custom online stores with secure payments, inventory management, and analytics.",
      },
      {
        icon: Settings,
        title: "Web Applications",
        desc: "Complex SaaS products, dashboards, and interactive tools built for scale.",
      },
      {
        icon: Users,
        title: "Landing Pages",
        desc: "High-converting pages designed to capture leads and maximize ROI on campaigns.",
      },
    ],
  },

  whyUs: {
    visual: "board",
    items: [
      {
        icon: Smartphone,
        title: "Responsive Design",
        desc: "Flawless experience across all devices — from mobile phones to ultra-wide monitors.",
      },
      {
        icon: Zap,
        title: "Lightning Fast",
        desc: "Optimized performance with lazy loading, code splitting, and CDN delivery under 2s load time.",
      },
      {
        icon: Shield,
        title: "Secure & Reliable",
        desc: "SSL, OWASP best practices, secure authentication, and regular security audits.",
      },
      {
        icon: Search,
        title: "SEO Optimized",
        desc: "Built-in SEO architecture with semantic HTML, structured data, and Core Web Vitals compliance.",
      },
      {
        icon: Gauge,
        title: "High Performance",
        desc: "99+ Lighthouse scores with server-side rendering and edge caching strategies.",
      },
      {
        icon: Layers,
        title: "Scalable Architecture",
        desc: "Modular, maintainable codebases that grow with your business without technical debt.",
      },
    ],
  },

  techStack: {
    heading: {
      badge: "Technologies",
      title: "Our",
      highlight: "Tech Stack",
      description:
        "We use battle-tested, modern technologies to build websites that are fast, secure, and maintainable.",
    },
    categories: ["Frontend", "Backend", "Database"],
    items: [
      { name: "React", category: "Frontend", icon: techIcons.react },
      { name: "Next.js", category: "Frontend", icon: techIcons.nextjs },
      { name: "Vue.js", category: "Frontend", icon: techIcons.vue },
      { name: "Angular", category: "Frontend", icon: techIcons.angular },
      { name: "TypeScript", category: "Frontend", icon: techIcons.typescript },
      { name: "Tailwind CSS", category: "Frontend", icon: techIcons.tailwind },
      { name: "Node.js", category: "Backend", icon: techIcons.nodejs },
      { name: "Laravel", category: "Backend", icon: techIcons.laravel },
      { name: "Python", category: "Backend", icon: techIcons.python },
      { name: "PHP", category: "Backend", icon: techIcons.php },
      { name: "Django", category: "Backend", icon: techIcons.django },
      { name: "Express.js", category: "Backend", icon: techIcons.express },
      { name: "PostgreSQL", category: "Database", icon: techIcons.postgresql },
      { name: "MongoDB", category: "Database", icon: techIcons.mongodb },
      { name: "MySQL", category: "Database", icon: techIcons.mysql },
      { name: "Firebase", category: "Database", icon: techIcons.firebase },
      { name: "Redis", category: "Database", icon: techIcons.redis },
      { name: "SQLite", category: "Database", icon: techIcons.sqlite },
    ],
  },

  process: {
    heading: {
      badge: "Our Process",
      title: "From Idea to",
      highlight: "Launch",
      description: "A proven 4-step process that ensures quality delivery, on time and within budget.",
    },
    steps: [
      {
        step: "01",
        icon: MessageSquare,
        title: "Discovery & Planning",
        desc: "We dive deep into your requirements, target audience, and business goals to create a detailed project roadmap.",
      },
      {
        step: "02",
        icon: PenTool,
        title: "Design & Prototyping",
        desc: "Interactive wireframes and high-fidelity mockups reviewed and iterated with your feedback until perfection.",
      },
      {
        step: "03",
        icon: Code,
        title: "Development & Testing",
        desc: "Agile development with bi-weekly sprints, code reviews, and comprehensive testing at every stage.",
      },
      {
        step: "04",
        icon: Rocket,
        title: "Launch & Support",
        desc: "Seamless deployment, performance monitoring, and ongoing maintenance to keep everything running smoothly.",
      },
    ],
  },

  cta: {
    title: "Ready to Build Your Dream Website?",
    description: "Let's turn your vision into a high-performing digital experience. Get a free consultation today.",
    primaryLabel: "Book a Free Call",
  },
} satisfies ServicePageContent;
