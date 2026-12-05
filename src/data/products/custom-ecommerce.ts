import {
  ChartColumn,
  Code,
  CreditCard,
  FileCode,
  Gauge,
  Headphones,
  Layers,
  MessageSquare,
  Package,
  PenTool,
  Plug,
  Rocket,
  Search,
  Shield,
  ShoppingBag,
  Smartphone,
  Tag,
  Truck,
  Users,
} from "lucide-react";

import type { ProductPageContent } from "./types";

export const customEcommercePage: ProductPageContent = {
  slug: "custom-ecommerce",
  meta: {
    title: "Custom Code eCommerce Website",
    description:
      "Fully custom-coded eCommerce website with your own admin panel, bKash/Nagad/SSLCommerz payments, courier integration and full code ownership.",
    keywords:
      "custom ecommerce website, custom online store, ecommerce development Bangladesh, bKash payment, courier integration, admin panel",
  },
  hero: {
    tone: "accent",
    badgeIcon: ShoppingBag,
    badge: "Custom Code eCommerce",
    title: "An Online Store Built",
    highlight: "Only for You",
    description:
      "A fully custom-coded eCommerce platform with your own admin dashboard, local payment gateways and courier integration — designed around how your business actually sells.",
    primaryCta: { label: "Get a Free Quote", href: "/book-call" },
    highlights: ["Own Admin Panel", "bKash & Nagad", "Courier Integration"],
    image: "/images/theme-fashion.webp",
    imageAlt: "Custom coded eCommerce store",
    floatingBadges: [
      { value: "0%", label: "Commission" },
      { value: "100%", label: "Your Code" },
    ],
  },
  stats: [
    { value: "0%", label: "Sales Commission" },
    { value: "100%", label: "Code Ownership" },
    { value: "bKash · Nagad", label: "Payments Ready" },
    { value: "WhatsApp", label: "Direct Support" },
  ],
  features: {
    badge: "Features",
    title: "Built-in",
    highlight: "Store Features",
    description: "Everything you need to sell online — and the freedom to add anything else.",
    items: [
      { icon: ChartColumn, title: "Custom Admin Panel", desc: "Manage products, orders, customers and reports from your own dashboard." },
      { icon: CreditCard, title: "Local & Global Payments", desc: "bKash, Nagad, Rocket, SSLCommerz, cards and cash on delivery." },
      { icon: Truck, title: "Courier Integration", desc: "Steadfast, Pathao & RedX order booking and tracking in one click." },
      { icon: Package, title: "Inventory & Variants", desc: "Stock tracking, sizes, colours, SKUs and low-stock alerts." },
      { icon: Tag, title: "Coupons & Offers", desc: "Discount codes, flash sales, combo offers and free-delivery rules." },
      { icon: Users, title: "Customer Accounts", desc: "Order history, wishlists, saved addresses and fast re-ordering." },
      { icon: Search, title: "SEO & Pixel Ready", desc: "Product schema, Facebook Pixel, Conversion API and GA4 built in." },
      { icon: Smartphone, title: "Mobile-First", desc: "A smooth, app-like shopping experience on every phone." },
    ],
  },
  advantages: {
    badge: "Why Custom",
    title: "Why Go",
    highlight: "Custom Code",
    description: "When templates and monthly platforms start holding your business back.",
    items: [
      { icon: Gauge, title: "Lightning Fast", desc: "Faster pages mean more orders and lower ad costs." },
      { icon: FileCode, title: "Full Ownership", desc: "Your code, your data — no monthly platform lock-in or fees." },
      { icon: Layers, title: "Unlimited Flexibility", desc: "Any feature, workflow or integration your business needs." },
      { icon: Plug, title: "API & ERP Ready", desc: "Connect your POS, accounting, warehouse or mobile app." },
      { icon: Shield, title: "Secure & Stable", desc: "No plugin conflicts, regular backups and secure checkout." },
      { icon: Headphones, title: "Remote Support", desc: "Dedicated online support, updates and improvements." },
    ],
  },
  pricing: {
    title: "Invest in Your",
    highlight: "Own Platform",
    description: "One-time development cost with optional monthly maintenance. No sales commission, ever.",
    periodStyle: "below",
    cta: { label: "Get a Free Quote", href: "/book-call" },
  },
  process: {
    badge: "Our Process",
    title: "From Planning to",
    highlight: "First Sale",
    description: "A transparent online process with a live preview link at every stage.",
    steps: [
      { step: "01", icon: MessageSquare, title: "Requirement Analysis", desc: "We map your products, payments, delivery and admin workflow." },
      { step: "02", icon: PenTool, title: "UI/UX Design", desc: "Store and admin dashboard designs tailored to your brand." },
      { step: "03", icon: Code, title: "Development & Testing", desc: "Custom coding, payment and courier integration, full QA." },
      { step: "04", icon: Rocket, title: "Launch & Training", desc: "Go live, online training for your staff, and ongoing support." },
    ],
  },
  cta: {
    title: "Ready to Build Your Own eCommerce Platform?",
    description: "Share your requirements and get a detailed proposal and cost estimate within 24 hours.",
  },
};
