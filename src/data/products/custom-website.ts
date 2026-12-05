import {
  Code,
  FileCode,
  Gauge,
  Headphones,
  Layers,
  LayoutDashboard,
  Lock,
  MessageSquare,
  PenTool,
  Rocket,
  Search,
  Server,
  Shield,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

import type { ProductPageContent } from "./types";

export const customWebsitePage: ProductPageContent = {
  slug: "custom-website",
  meta: {
    title: "Custom Coded Website Development",
    description:
      "100% hand-coded business websites built with Next.js & React — blazing fast, SEO-ready, secure and fully owned by you. No page builders, no bloat.",
    keywords:
      "custom website, hand coded website, Next.js website, React website, business website, fast website, SEO website",
  },
  hero: {
    tone: "primary",
    badgeIcon: Code,
    badge: "Custom Coded Website",
    title: "Websites Built",
    highlight: "Line by Line",
    description:
      "No templates, no page builders. We hand-code your website with Next.js and React so it loads instantly, ranks better on Google, and looks exactly the way your brand deserves.",
    primaryCta: { label: "Get a Free Quote", href: "/book-call" },
    highlights: ["90+ PageSpeed", "SEO-Ready", "100% Code Ownership"],
    image: "/images/hero-webdev.jpg",
    imageAlt: "Custom coded website development",
    floatingBadges: [
      { value: "<1s", label: "Load Time" },
      { value: "100%", label: "Custom" },
    ],
  },
  stats: [
    { value: "<1s", label: "Load Time Target" },
    { value: "90+", label: "PageSpeed Target" },
    { value: "100%", label: "Code Ownership" },
    { value: "WhatsApp", label: "Direct Support" },
  ],
  features: {
    badge: "What You Get",
    title: "Everything a",
    highlight: "Modern Website Needs",
    description: "Hand-crafted features that make your website fast, secure, and easy to grow.",
    items: [
      { icon: Sparkles, title: "Unique UI/UX Design", desc: "A one-of-a-kind design crafted for your brand — never a reused template." },
      { icon: Gauge, title: "Blazing Performance", desc: "Optimised code, images and caching for 90+ Google PageSpeed scores." },
      { icon: Search, title: "SEO Foundation", desc: "Semantic HTML, meta tags, sitemap, schema markup and clean URLs built in." },
      { icon: Smartphone, title: "Fully Responsive", desc: "Pixel-perfect on every screen — mobile, tablet, laptop and desktop." },
      { icon: LayoutDashboard, title: "Admin Dashboard", desc: "Optional CMS or custom dashboard to update content without touching code." },
      { icon: Shield, title: "Security First", desc: "HTTPS, secure headers and no vulnerable plugins to patch every week." },
      { icon: Layers, title: "Scalable Architecture", desc: "Modular, reusable components that make adding new pages simple." },
      { icon: Zap, title: "Integrations", desc: "Forms, WhatsApp, payment gateways, analytics and any API you need." },
    ],
  },
  advantages: {
    badge: "Why Custom Code",
    title: "Better Than",
    highlight: "Page Builders",
    description: "Why businesses switch from WordPress builders to custom-coded websites.",
    items: [
      { icon: Rocket, title: "Much Faster", desc: "No heavy builder scripts — your pages load in under a second." },
      { icon: Lock, title: "No Plugin Risks", desc: "Nothing to break after updates and far fewer security holes." },
      { icon: FileCode, title: "You Own the Code", desc: "Full source code handed over — host it anywhere you like." },
      { icon: Search, title: "Higher Rankings", desc: "Speed and clean markup are direct Google ranking factors." },
      { icon: Server, title: "Low Hosting Cost", desc: "Static and serverless hosting keeps monthly costs tiny." },
      { icon: Headphones, title: "Remote Support", desc: "Our team supports you online — fixes and updates anytime." },
    ],
  },
  pricing: {
    title: "Simple,",
    highlight: "One-Time Pricing",
    description: "Pay once, own it forever. Every plan includes deployment, SSL and free support.",
    cta: { label: "Get Started", href: "/book-call" },
  },
  process: {
    badge: "Our Process",
    title: "From Idea to",
    highlight: "Launch",
    description: "A clear, fully online process — you see progress every step of the way.",
    steps: [
      { step: "01", icon: MessageSquare, title: "Discovery Call", desc: "We understand your business, goals and audience over a quick online meeting." },
      { step: "02", icon: PenTool, title: "Design", desc: "Figma mockups of every page, revised until you love them." },
      { step: "03", icon: Code, title: "Development", desc: "Hand-coding, testing and optimising on a live preview link you can check anytime." },
      { step: "04", icon: Rocket, title: "Launch & Support", desc: "Deployment to your domain, SEO setup, handover and ongoing support." },
    ],
  },
  cta: {
    title: "Ready for a Website That Actually Performs?",
    description: "Tell us about your business — get a free proposal and timeline within 24 hours.",
  },
};
