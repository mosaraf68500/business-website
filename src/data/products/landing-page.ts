import {
  ChartColumn,
  Clock,
  Gauge,
  Headphones,
  LayoutTemplate,
  MessageSquare,
  MousePointerClick,
  PenTool,
  RefreshCw,
  Rocket,
  ShoppingCart,
  Smartphone,
  Star,
  Target,
  TestTube,
  Zap,
} from "lucide-react";

import type { ProductPageContent } from "./types";

export const landingPagePage: ProductPageContent = {
  slug: "landing-page",
  meta: {
    title: "High-Converting Landing Page Design",
    description:
      "Conversion-focused landing pages for Facebook & Google ads — fast-loading, mobile-first, with order forms, Pixel & GA4 tracking. Delivered in 3–5 days.",
    keywords:
      "landing page design, sales page, facebook ads landing page, product landing page, order form, conversion rate optimization",
  },
  hero: {
    tone: "accent",
    badgeIcon: LayoutTemplate,
    badge: "Landing Page",
    title: "Landing Pages That",
    highlight: "Turn Clicks Into Sales",
    description:
      "Stop wasting ad budget on slow, confusing pages. We build fast, persuasive landing pages with order forms and full tracking — so every click has the best chance to convert.",
    primaryCta: { label: "Order a Landing Page", href: "/book-call" },
    highlights: ["3–5 Day Delivery", "Pixel & GA4 Ready", "Mobile-First"],
    image: "/images/hero-uiux.jpg",
    imageAlt: "High-converting landing page design",
    floatingBadges: [
      { value: "3–5 days", label: "Delivery" },
      { value: "<2s", label: "Load Time" },
    ],
  },
  stats: [
    { value: "3–5", label: "Days Delivery" },
    { value: "<2s", label: "Load Time" },
    { value: "Pixel + CAPI", label: "Tracking Ready" },
    { value: "WhatsApp", label: "Direct Support" },
  ],
  features: {
    badge: "Features",
    title: "Built to",
    highlight: "Convert",
    description: "Every section is designed with one goal — getting your visitor to take action.",
    items: [
      { icon: Target, title: "Conversion Copy", desc: "Headlines, offers and CTAs written to persuade your exact audience." },
      { icon: MousePointerClick, title: "Order & Lead Forms", desc: "Simple forms with cash-on-delivery, WhatsApp or email notifications." },
      { icon: ChartColumn, title: "Full Tracking", desc: "Facebook Pixel, Conversion API, GA4 and Google Ads tags set up correctly." },
      { icon: Gauge, title: "Ultra-Fast Loading", desc: "Under 2 seconds on mobile data — fewer visitors bounce away." },
      { icon: Smartphone, title: "Mobile-First", desc: "Designed for phones first, where most of your ad traffic comes from." },
      { icon: Star, title: "Social Proof", desc: "Reviews, testimonials, trust badges and urgency elements." },
      { icon: ShoppingCart, title: "Upsell & Combo", desc: "Order bumps and combo offers to increase average order value." },
      { icon: Zap, title: "Instant Edits", desc: "Quick changes to price, offer or copy whenever your campaign needs it." },
    ],
  },
  advantages: {
    badge: "Why Us",
    title: "More Sales From the",
    highlight: "Same Ad Budget",
    description: "A better landing page is the cheapest way to lower your cost per order.",
    items: [
      { icon: Clock, title: "Fast Delivery", desc: "Your page is ready in 3–5 days, so campaigns start sooner." },
      { icon: TestTube, title: "A/B Test Ready", desc: "Variant pages to test headlines, offers and layouts." },
      { icon: RefreshCw, title: "Free Revisions", desc: "Changes until the page matches your vision." },
      { icon: Gauge, title: "Lower Ad Costs", desc: "Fast, relevant pages improve ad quality scores." },
      { icon: ChartColumn, title: "Data-Driven", desc: "Tracking shows exactly what converts and what doesn't." },
      { icon: Headphones, title: "Remote Support", desc: "Quick online support whenever you launch a new campaign." },
    ],
  },
  pricing: {
    title: "Affordable",
    highlight: "Landing Pages",
    description: "Fixed prices, fast delivery. Hosting and domain setup help included.",
    cta: { label: "Order Now", href: "/book-call" },
  },
  process: {
    badge: "Our Process",
    title: "Live in",
    highlight: "4 Simple Steps",
    description: "Everything happens online — from brief to launch.",
    steps: [
      { step: "01", icon: MessageSquare, title: "Share Your Offer", desc: "Tell us about your product, audience and campaign goal." },
      { step: "02", icon: PenTool, title: "Copy & Design", desc: "We write persuasive copy and design a mobile-first layout." },
      { step: "03", icon: LayoutTemplate, title: "Build & Track", desc: "Development, order form, Pixel and GA4 setup." },
      { step: "04", icon: Rocket, title: "Launch", desc: "Go live on your domain and start running ads the same day." },
    ],
  },
  cta: {
    title: "Ready to Get More Orders From Your Ads?",
    description: "Send us your product details — get a landing page plan and price within 24 hours.",
  },
};
