import {
  Award,
  Clapperboard,
  Eye,
  Film,
  Heart,
  Instagram,
  Layers,
  Megaphone,
  MessageSquare,
  Music,
  PenTool,
  Rocket,
  Scissors,
  Sparkles,
  Video,
  Youtube,
  Zap,
} from "lucide-react";

import { techIcons } from "@/data/tech-icons";
import type { ServicePageContent } from "./types";

const STUDIO_IMAGE = "/images/video-studio.jpg";

export const videoEditingPage = {
  meta: {
    title: "Video Editing Services",
    description:
      "Professional video editing — corporate videos, social media reels, motion graphics, ad commercials, and YouTube content with cinematic quality and fast turnaround.",
    path: "/services/video-editing",
    keywords: "video editing, motion graphics, corporate video, social media reels, YouTube editing, ad production",
  },
  hero: {
    eyebrow: { icon: Video, label: "Video Editing", tone: "accent" },
    title: "Videos That",
    highlight: "Captivate & Convert",
    description:
      "From viral reels to cinematic brand films — we craft scroll-stopping video content with professional editing, motion graphics, and sound design.",
    primaryCta: { label: "Start Your Project", href: "/book-call" },
    secondaryCta: { label: "View Our Work", href: "/portfolio" },
    highlights: ["Reels & Shorts", "Motion Graphics", "Fast Delivery"],
    image: { src: "/images/hero-video.jpg", alt: "Video Editing" },
    floatingBadges: [
      { value: "Reels", label: "& Shorts" },
      { value: "4K", label: "Ultra HD" },
    ],
    glows: { top: "left-1/4 bg-accent/5", bottom: "right-1/4 bg-primary/5" },
  },
  stats: [
    { value: "4K", label: "Export Quality" },
    { value: "Reels", label: "Shorts & Ads" },
    { value: "24h", label: "Fast Turnaround" },
    { value: "Free", label: "Revisions" },
  ],
  offerings: {
    heading: {
      badge: "What We Create",
      title: "Video",
      highlight: "Services",
      description:
        "From short-form social content to long-form cinematic productions — we handle every type of video project.",
    },
    items: [
      {
        icon: Film,
        title: "Corporate Videos",
        desc: "Professional corporate films, company profiles, and investor presentations that build credibility and trust.",
      },
      {
        icon: Instagram,
        title: "Social Media Reels",
        desc: "Trending short-form content for Instagram, TikTok, and YouTube Shorts optimized for maximum engagement.",
      },
      {
        icon: Sparkles,
        title: "Motion Graphics",
        desc: "Eye-catching animated logos, title sequences, infographics, and explainer videos with stunning visual effects.",
      },
      {
        icon: Megaphone,
        title: "Ad Commercials",
        desc: "High-converting video ads for Facebook, YouTube, and Google — crafted to drive clicks and conversions.",
      },
      {
        icon: Youtube,
        title: "YouTube Content",
        desc: "Full YouTube video editing — intros, outros, transitions, color grading, and thumbnail design included.",
      },
      {
        icon: Clapperboard,
        title: "Event Highlights",
        desc: "Wedding films, conference recaps, and event highlight reels that capture every memorable moment beautifully.",
      },
    ],
  },
  deliverables: {
    heading: {
      badge: "Formats",
      title: "Video",
      highlight: "Formats",
      description: "We deliver content in every format your brand needs — optimized for each platform and use case.",
    },
    items: [
      { title: "Short-Form", duration: "15s – 60s", description: "Reels, TikTok, Shorts, Stories" },
      { title: "Mid-Form", duration: "1 – 5 min", description: "Ads, Promos, Explainers, Trailers" },
      { title: "Long-Form", duration: "5 – 30 min", description: "YouTube, Webinars, Documentaries" },
      { title: "Motion Design", duration: "Custom", description: "Logo Reveals, Intros, Infographics" },
    ],
  },
  whyUs: {
    image: STUDIO_IMAGE,
    items: [
      {
        icon: Eye,
        title: "Cinematic Quality",
        desc: "Hollywood-grade color grading, transitions, and visual storytelling that elevate your content.",
      },
      {
        icon: Zap,
        title: "Quick Turnaround",
        desc: "Fast delivery without sacrificing quality — short-form content in 24-48h, long-form in 3-5 days.",
      },
      {
        icon: Music,
        title: "Licensed Audio",
        desc: "Royalty-free music, sound effects, and professional audio mixing for broadcast-ready output.",
      },
      {
        icon: Award,
        title: "Platform Optimized",
        desc: "Videos formatted and optimized for every platform — YouTube, Instagram, TikTok, LinkedIn, and more.",
      },
      {
        icon: Heart,
        title: "Unlimited Revisions",
        desc: "We refine until you're thrilled. Every project includes multiple revision rounds at no extra cost.",
      },
      {
        icon: Layers,
        title: "Multi-Format Delivery",
        desc: "Final files delivered in all formats — MP4, MOV, GIF, and platform-specific exports ready to publish.",
      },
    ],
  },
  tools: {
    heading: { badge: "Tools", title: "Industry-Leading", highlight: "Software" },
    items: [
      { name: "Adobe Premiere Pro", icon: techIcons.premierePro },
      { name: "After Effects", icon: techIcons.afterEffects },
      { name: "DaVinci Resolve", icon: techIcons.davinciResolve },
      { name: "Final Cut Pro", icon: techIcons.finalCutPro },
      { name: "Cinema 4D", icon: techIcons.cinema4d },
      { name: "Blender", icon: techIcons.blender },
    ],
  },
  process: {
    heading: {
      badge: "Our Process",
      title: "From Raw Footage to",
      highlight: "Final Cut",
      description: "A streamlined production workflow that delivers polished, on-brand content every time.",
    },
    steps: [
      {
        step: "01",
        icon: MessageSquare,
        title: "Creative Brief",
        desc: "Understanding your vision, brand guidelines, target audience, and the story you want to tell.",
      },
      {
        step: "02",
        icon: PenTool,
        title: "Storyboard & Script",
        desc: "Planning the narrative flow, shot sequences, transitions, and visual style before editing begins.",
      },
      {
        step: "03",
        icon: Scissors,
        title: "Edit & Polish",
        desc: "Professional editing with color grading, motion graphics, sound design, and visual effects.",
      },
      {
        step: "04",
        icon: Rocket,
        title: "Review & Deliver",
        desc: "Client review rounds, final refinements, and delivery in all required formats and resolutions.",
      },
    ],
  },
  cta: {
    title: "Ready to Create Stunning Video Content?",
    description:
      "Let's bring your vision to life with professional video editing. Get a free creative consultation today.",
    primaryLabel: "Book a Free Call",
  },
} satisfies ServicePageContent;
