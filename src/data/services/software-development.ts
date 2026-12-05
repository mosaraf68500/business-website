import {
  ChartColumn,
  Cloud,
  Code,
  Cog,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  MessageSquare,
  Monitor,
  PenTool,
  Rocket,
  Server,
  Shield,
  Workflow,
  Zap,
} from "lucide-react";

import { techIcons } from "@/data/tech-icons";
import type { ServicePageContent } from "./types";


export const softwareDevelopmentPage = {
  meta: {
    title: "Software Development Services",
    description:
      "Custom software development — SaaS, CRM, ERP, enterprise applications, and AI-powered automation built with modern technologies and agile methodology.",
    path: "/services/software-development",
    keywords: "software development, SaaS, CRM, ERP, enterprise software, custom applications",
  },
  hero: {
    eyebrow: { icon: Monitor, label: "Software Development", tone: "primary" },
    title: "Enterprise Software",
    highlight: "Built to Scale",
    description:
      "We build robust, scalable software solutions — from custom CRM systems to AI-powered SaaS platforms — engineered for performance, security, and growth.",
    primaryCta: { label: "Start Your Project", href: "/book-call" },
    secondaryCta: { label: "View Our Work", href: "/portfolio" },
    highlights: ["Scalable Architecture", "Secure by Design", "Full Code Ownership"],
    image: { src: "/images/hero-software.jpg", alt: "Software Development" },
    floatingBadges: [
      { value: "100%", label: "Your Code" },
      { value: "Agile", label: "Sprints" },
    ],
    glows: { top: "right-1/3 bg-primary/5", bottom: "left-0 bg-accent/5" },
  },
  stats: [
    { value: "100%", label: "Code Ownership" },
    { value: "2-week", label: "Sprints" },
    { value: "Live", label: "Preview Links" },
    { value: "<24h", label: "Reply Time" },
  ],
  offerings: {
    heading: {
      badge: "What We Build",
      title: "Software",
      highlight: "Solutions",
      description:
        "From startup MVPs to enterprise-grade platforms — we build software that powers businesses at every scale.",
    },
    items: [
      {
        icon: Cog,
        title: "Custom Software",
        desc: "Tailor-made software solutions built from the ground up to solve your unique business challenges and workflows.",
      },
      {
        icon: Cloud,
        title: "SaaS Products",
        desc: "Scalable, multi-tenant SaaS platforms with subscription management, analytics dashboards, and API integrations.",
      },
      {
        icon: ChartColumn,
        title: "CRM & ERP Systems",
        desc: "Custom CRM and ERP solutions that streamline operations, automate tasks, and centralize your business data.",
      },
      {
        icon: Cpu,
        title: "AI & Automation",
        desc: "Intelligent automation, machine learning models, and AI-powered features that transform your business operations.",
      },
      {
        icon: Globe,
        title: "API Development",
        desc: "Robust RESTful and GraphQL APIs designed for performance, security, and seamless third-party integrations.",
      },
      {
        icon: Server,
        title: "Cloud Infrastructure",
        desc: "Cloud-native architecture on AWS, GCP, or Azure with CI/CD pipelines, monitoring, and auto-scaling.",
      },
    ],
  },
  whyUs: {
    visual: "board",
    items: [
      {
        icon: Shield,
        title: "Enterprise Security",
        desc: "SOC 2 compliant practices, encrypted data, role-based access, and regular security audits.",
      },
      {
        icon: Zap,
        title: "High Performance",
        desc: "Optimized architectures handling millions of requests with sub-second response times.",
      },
      {
        icon: Layers,
        title: "Scalable Architecture",
        desc: "Microservices and modular designs that grow seamlessly with your user base and data.",
      },
      {
        icon: Workflow,
        title: "Agile Development",
        desc: "Bi-weekly sprints, continuous delivery, and transparent communication throughout the project.",
      },
      {
        icon: Lock,
        title: "Data Privacy",
        desc: "Secure data handling with encryption at rest and in transit, audit trails, and access controls.",
      },
      {
        icon: Database,
        title: "Reliable Infrastructure",
        desc: "High-availability hosting with automated backups, disaster recovery, and real-time monitoring.",
      },
    ],
  },
  tools: {
    heading: {
      badge: "Technologies",
      title: "Our",
      highlight: "Tech Stack",
      description: "Battle-tested technologies chosen for reliability, performance, and developer productivity.",
    },
    items: [
      { name: "React", icon: techIcons.react },
      { name: "TypeScript", icon: techIcons.typescript },
      { name: "Node.js", icon: techIcons.nodejs },
      { name: "Python", icon: techIcons.python },
      { name: "PostgreSQL", icon: techIcons.postgresql },
      { name: "MongoDB", icon: techIcons.mongodb },
      { name: "Docker", icon: techIcons.docker },
      { name: "AWS", icon: techIcons.aws },
    ],
  },
  process: {
    heading: {
      badge: "Our Process",
      title: "From Concept to",
      highlight: "Production",
      description: "A proven agile methodology that delivers quality software on time and within budget.",
    },
    steps: [
      {
        step: "01",
        icon: MessageSquare,
        title: "Requirements Analysis",
        desc: "Deep understanding of your business processes, pain points, and goals through stakeholder workshops.",
      },
      {
        step: "02",
        icon: PenTool,
        title: "Architecture & Design",
        desc: "System architecture, database design, API specifications, and UI/UX wireframes reviewed together.",
      },
      {
        step: "03",
        icon: Code,
        title: "Agile Development",
        desc: "Iterative development with bi-weekly demos, code reviews, automated testing, and CI/CD pipelines.",
      },
      {
        step: "04",
        icon: Rocket,
        title: "Deploy & Maintain",
        desc: "Production deployment, performance monitoring, ongoing support, and feature enhancements.",
      },
    ],
  },
  cta: {
    title: "Ready to Build Your Next Software Product?",
    description:
      "Let's turn your business idea into a powerful, scalable software solution. Get a free technical consultation.",
    primaryLabel: "Book a Free Call",
  },
} satisfies ServicePageContent;
