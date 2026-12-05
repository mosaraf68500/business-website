import {
  BrainCircuit,
  ChartColumn,
  Clock,
  Globe,
  Headphones,
  Languages,
  MessageSquare,
  PenTool,
  Plug,
  Rocket,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";

import type { ProductFeature, ProductProcessStep, ProductStat } from "@/components/sections/product";

export const CHATBOT_HERO_IMAGE = "/images/hero-chatbot.jpg";

export const chatbotHighlights = ["24/7 Availability", "Replies in Seconds", "Bangla & English"];

export const chatbotStats: ProductStat[] = [
  { value: "24/7", label: "Availability" },
  { value: "<3s", label: "Response Time" },
  { value: "BN + EN", label: "Languages" },
  { value: "Web · FB · WA", label: "Channels" },
];

export const chatbotUseCases: ProductFeature[] = [
  {
    icon: Headphones,
    title: "Customer Support",
    desc: "24/7 instant responses to FAQs, order tracking, complaints, and ticket routing — so your team handles only what matters.",
  },
  {
    icon: Users,
    title: "Lead Generation",
    desc: "Engage website visitors, qualify leads with smart questions, capture contact info, and book meetings automatically.",
  },
  {
    icon: MessageSquare,
    title: "Sales Assistant",
    desc: "Product recommendations, upselling, cart recovery, and guided purchasing — boosting conversion rates.",
  },
  {
    icon: BrainCircuit,
    title: "Internal Knowledge Base",
    desc: "Train the bot on your SOPs, policies, and docs — employees get instant answers without searching.",
  },
  {
    icon: Clock,
    title: "Appointment Booking",
    desc: "Let customers schedule, reschedule, and cancel appointments directly through the chatbot interface.",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    desc: "Serve customers in 50+ languages with automatic detection and natural translation.",
  },
];

export const chatbotFeatures: ProductFeature[] = [
  {
    icon: BrainCircuit,
    title: "Custom AI Training",
    desc: "Train on your business data — documents, FAQs, product catalogs, and past conversations.",
  },
  {
    icon: Plug,
    title: "Seamless Integrations",
    desc: "Connect with WhatsApp, Messenger, Slack, your website, CRM, and helpdesk tools.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "Encrypted conversations, secure data handling, and admin access controls.",
  },
  {
    icon: Sparkles,
    title: "Human Handoff",
    desc: "Smart escalation to live agents when the bot detects complex or sensitive queries.",
  },
  {
    icon: ChartColumn,
    title: "Analytics Dashboard",
    desc: "Conversation insights, satisfaction scores, resolution rates, and ROI tracking.",
  },
  {
    icon: Languages,
    title: "No-Code Builder",
    desc: "Visual flow builder to customize conversations, responses, and workflows without coding.",
  },
];

export const chatbotChannels = [
  "Website Widget",
  "Facebook Messenger",
  "WhatsApp Business",
  "Telegram Bot",
  "Instagram DM",
  "Slack",
  "Microsoft Teams",
];

export const chatbotProcess: ProductProcessStep[] = [
  {
    step: "01",
    icon: MessageSquare,
    title: "Discovery",
    desc: "Understanding your use cases, customer pain points, and automation goals.",
  },
  {
    step: "02",
    icon: PenTool,
    title: "Design & Train",
    desc: "Building conversation flows, training the AI on your data, and designing the chat UI.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Deploy & Integrate",
    desc: "Launching across your channels — website, WhatsApp, Messenger — with CRM hooks.",
  },
  {
    step: "04",
    icon: ChartColumn,
    title: "Optimize & Scale",
    desc: "Monitoring performance, refining responses, and expanding capabilities over time.",
  },
];
