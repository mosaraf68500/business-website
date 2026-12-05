import {
  Award,
  ChartColumn,
  ChartLine,
  DollarSign,
  Eye,
  Heart,
  Layers,
  MessageSquare,
  MousePointerClick,
  PenTool,
  Rocket,
  Search,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

import { techIcons } from "@/data/tech-icons";
import type { ServicePageContent } from "./types";


export const digitalMarketingPage = {
  meta: {
    title: "Digital Marketing Services",
    description:
      "Results-driven digital marketing — Facebook Ads, Google Ads, SEO, social media management, and marketing creatives that drive revenue and growth.",
    path: "/services/digital-marketing",
    keywords: "digital marketing, Facebook Ads, Google Ads, SEO, PPC, social media marketing, marketing creatives",
  },
  hero: {
    eyebrow: { icon: TrendingUp, label: "Digital Marketing", tone: "accent" },
    title: "Ads That",
    highlight: "Drive Revenue",
    description:
      "Facebook Ads, Google Ads, stunning marketing creatives, and full-funnel strategies — we turn ad spend into predictable growth for your business.",
    primaryCta: { label: "Get Free Audit", href: "/contact" },
    secondaryCta: { label: "View Results", href: "/portfolio" },
    highlights: ["Meta & Google Ads", "Pixel + CAPI Setup", "Weekly Reports"],
    image: { src: "/images/hero-marketing.jpg", alt: "Digital Marketing" },
    floatingBadges: [
      { value: "Weekly", label: "Reports" },
      { value: "ROAS", label: "Focused" },
    ],
    glows: { top: "left-1/4 bg-accent/5", bottom: "right-1/4 bg-primary/5" },
  },
  stats: [
    { value: "Meta", label: "& Google Ads" },
    { value: "Weekly", label: "Performance Reports" },
    { value: "Pixel + CAPI", label: "Tracking Setup" },
    { value: "No", label: "Lock-in Contracts" },
  ],
  offerings: {
    heading: {
      badge: "What We Offer",
      title: "Marketing",
      highlight: "Services",
      description:
        "Full-funnel digital marketing — from awareness campaigns to conversion-focused ads and everything in between.",
    },
    items: [
      {
        icon: Target,
        title: "Facebook & Instagram Ads",
        desc: "High-converting paid campaigns on Meta platforms — audience targeting, retargeting, lookalike audiences, and A/B testing for maximum ROI.",
      },
      {
        icon: Search,
        title: "Google Ads (PPC)",
        desc: "Search, Display, Shopping, and YouTube ads managed by certified experts — driving qualified traffic and reducing cost-per-acquisition.",
      },
      {
        icon: PenTool,
        title: "Marketing Creatives",
        desc: "Scroll-stopping ad creatives, banners, carousel designs, and video ads tailored for every platform and campaign objective.",
      },
      {
        icon: ChartColumn,
        title: "SEO & Content Marketing",
        desc: "On-page & off-page SEO, keyword research, blog content, and link-building strategies to dominate organic search rankings.",
      },
      {
        icon: Users,
        title: "Social Media Management",
        desc: "End-to-end social media strategy — content calendars, community management, engagement growth, and performance reporting.",
      },
      {
        icon: ChartLine,
        title: "Analytics & Reporting",
        desc: "Comprehensive dashboards with real-time campaign metrics, conversion tracking, and actionable insights for data-driven decisions.",
      },
    ],
  },
  platforms: {
    heading: { badge: "Platforms", title: "We Advertise", highlight: "Everywhere" },
    items: [
      { name: "Facebook Ads", icon: techIcons.facebook },
      { name: "Instagram Ads", icon: techIcons.instagram },
      { name: "Google Search", icon: techIcons.google },
      { name: "Google Display", icon: techIcons.googleAds },
      { name: "YouTube Ads", icon: techIcons.youtube },
      { name: "LinkedIn Ads", icon: techIcons.linkedin },
      { name: "TikTok Ads", icon: techIcons.tiktok },
      { name: "Google Shopping", icon: techIcons.google },
    ],
  },
  whyUs: {
    visual: "board",
    items: [
      {
        icon: DollarSign,
        title: "Maximized ROI",
        desc: "Every dollar optimized for returns — data-driven bidding, smart budgets, and continuous A/B testing.",
      },
      {
        icon: MousePointerClick,
        title: "Precision Targeting",
        desc: "Reach your ideal customers with laser-focused audience segmentation and behavioral targeting.",
      },
      {
        icon: Eye,
        title: "Creative Excellence",
        desc: "Platform-native ad creatives designed to stop the scroll and drive engagement.",
      },
      {
        icon: Zap,
        title: "Fast Results",
        desc: "Launch campaigns within 48 hours — start seeing leads and conversions from day one.",
      },
      {
        icon: Award,
        title: "Certified Experts",
        desc: "Google & Meta certified marketers with 5+ years managing high-budget campaigns.",
      },
      {
        icon: Heart,
        title: "Transparent Reporting",
        desc: "Weekly reports with clear KPIs — no vanity metrics, just real business impact.",
      },
    ],
  },
  process: {
    heading: {
      badge: "Our Process",
      title: "From Audit to",
      highlight: "Scale",
      description: "A proven 4-step framework that turns ad spend into predictable, scalable revenue growth.",
    },
    steps: [
      {
        step: "01",
        icon: MessageSquare,
        title: "Discovery & Audit",
        desc: "Understanding your business goals, target audience, competitors, and auditing existing campaigns.",
      },
      {
        step: "02",
        icon: Layers,
        title: "Strategy & Creatives",
        desc: "Building a data-backed campaign strategy with custom ad creatives and landing page recommendations.",
      },
      {
        step: "03",
        icon: Rocket,
        title: "Launch & Optimize",
        desc: "Launching campaigns with real-time monitoring, bid optimization, and creative testing.",
      },
      {
        step: "04",
        icon: ChartColumn,
        title: "Report & Scale",
        desc: "Delivering transparent performance reports and scaling winning campaigns for sustained growth.",
      },
    ],
  },
  cta: {
    title: "Ready to Scale Your Business with Ads?",
    description:
      "Get a free campaign audit and custom strategy — no commitment, just actionable insights to grow your revenue.",
    primaryLabel: "Get Free Audit",
  },
} satisfies ServicePageContent;
