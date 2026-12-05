import {
  ChartColumn,
  Cloud,
  CreditCard,
  Globe,
  Headphones,
  LayoutTemplate,
  MessageSquare,
  Package,
  Palette,
  RefreshCw,
  Rocket,
  Search,
  Settings,
  Shield,
  Smartphone,
  Store,
  Truck,
  Wallet,
} from "lucide-react";

import type { ProductPageContent } from "./types";

export const ecommerceSaasPage: ProductPageContent = {
  slug: "ecommerce-saas",
  meta: {
    title: "eCommerce SaaS — Online Store Subscription",
    description:
      "Start your online shop in minutes with our subscription eCommerce platform — hosting, SSL, payments, courier integration and free updates included. No coding needed.",
    keywords:
      "ecommerce saas, online store subscription, ecommerce platform Bangladesh, monthly online shop, ready ecommerce website",
  },
  hero: {
    tone: "primary",
    badgeIcon: Cloud,
    badge: "eCommerce SaaS",
    title: "Your Online Shop,",
    highlight: "Ready in Minutes",
    description:
      "Launch a professional online store on a simple monthly subscription. Hosting, security, updates and payment gateways are all included — you just add products and start selling.",
    primaryCta: { label: "Start Your Store", href: "/book-call" },
    highlights: ["No Coding Needed", "Hosting Included", "Cancel Anytime"],
    image: "/images/theme-grocery.webp",
    imageAlt: "eCommerce SaaS online store platform",
    floatingBadges: [
      { value: "৳999", label: "From / Month" },
      { value: "Cancel", label: "Anytime" },
    ],
  },
  stats: [
    { value: "10 min", label: "Store Setup" },
    { value: "৳0", label: "Setup Fee" },
    { value: "Cancel", label: "Anytime" },
    { value: "WhatsApp", label: "Direct Support" },
  ],
  features: {
    badge: "Features",
    title: "Everything to",
    highlight: "Sell Online",
    description: "A complete eCommerce toolkit, managed and updated by us.",
    items: [
      { icon: LayoutTemplate, title: "Ready Themes", desc: "Beautiful store themes for fashion, gadgets, grocery and more." },
      { icon: Package, title: "Product & Order Management", desc: "Add products, manage stock and process orders from one dashboard." },
      { icon: CreditCard, title: "Payment Gateways", desc: "bKash, Nagad, SSLCommerz and cash on delivery ready to switch on." },
      { icon: Truck, title: "Courier Integration", desc: "Book Steadfast, Pathao & RedX deliveries directly from orders." },
      { icon: ChartColumn, title: "Sales Dashboard", desc: "Daily sales, top products and customer insights at a glance." },
      { icon: Globe, title: "Custom Domain", desc: "Connect your own .com or .com.bd domain with free SSL." },
      { icon: Search, title: "SEO & Pixel", desc: "SEO settings, Facebook Pixel and GA4 built into every store." },
      { icon: Smartphone, title: "Mobile Store Manager", desc: "Run your shop from your phone — anytime, anywhere." },
    ],
  },
  advantages: {
    badge: "Why SaaS",
    title: "Start Small,",
    highlight: "Grow Big",
    description: "All the power of a custom store without the upfront cost.",
    items: [
      { icon: Wallet, title: "Low Monthly Cost", desc: "No large upfront investment — pay as you grow." },
      { icon: Cloud, title: "Hosting Included", desc: "Fast cloud hosting, SSL and daily backups handled for you." },
      { icon: RefreshCw, title: "Free Updates", desc: "New features and security updates added automatically." },
      { icon: Palette, title: "Easy Customisation", desc: "Change colours, logo, banners and layout without code." },
      { icon: Shield, title: "Secure Platform", desc: "Protected checkout and customer data on every plan." },
      { icon: Headphones, title: "Remote Support", desc: "Online setup help and support whenever you need it." },
    ],
  },
  pricing: {
    title: "Plans for",
    highlight: "Every Stage",
    description: "No setup fee. Upgrade, downgrade or cancel anytime.",
    cta: { label: "Start Now", href: "/book-call" },
  },
  process: {
    badge: "Get Started",
    title: "Selling Online in",
    highlight: "4 Easy Steps",
    description: "Set up entirely online — no meetings or office visits needed.",
    steps: [
      { step: "01", icon: MessageSquare, title: "Choose a Plan", desc: "Pick the plan that fits your business size." },
      { step: "02", icon: Store, title: "Pick a Theme", desc: "Select a store design and add your logo and colours." },
      { step: "03", icon: Settings, title: "Add Products", desc: "Upload products, set prices and turn on payments." },
      { step: "04", icon: Rocket, title: "Start Selling", desc: "Connect your domain and launch — we help every step." },
    ],
  },
  cta: {
    title: "Ready to Open Your Online Shop?",
    description: "Talk to us today and get your store live this week — no coding, no hassle.",
  },
};
