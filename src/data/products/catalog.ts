import {
  Bot,
  Brain,
  ChartColumn,
  Cloud,
  Code,
  CreditCard,
  Gauge,
  Globe,
  Headphones,
  LayoutTemplate,
  MessageCircle,
  MousePointerClick,
  Package,
  Plug,
  Rocket,
  Search,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Single source of truth for the product line-up.
 * Drives the navbar "Products" mega menu and the home page product cards.
 */
export interface ProductSummary {
  slug: string;
  href: string;
  icon: LucideIcon;
  title: string;
  /** One-liner for the navbar mega menu. */
  menuDesc: string;
  /** Short paragraph for the home page card. */
  desc: string;
  features: { icon: LucideIcon; text: string }[];
}

export const products: ProductSummary[] = [
  {
    slug: "ecommerce",
    href: "/products/ecommerce",
    icon: ShoppingCart,
    title: "eCommerce Website",
    menuDesc: "Ready online stores with payment integration",
    desc: "Launch and scale your online store with custom storefronts, secure payments, and inventory management — all built for growth.",
    features: [
      { icon: CreditCard, text: "Secure Payment Gateways" },
      { icon: Sparkles, text: "Custom Storefront Design" },
      { icon: ChartColumn, text: "Real-time Sales Analytics" },
      { icon: Globe, text: "Multi-currency Support" },
      { icon: Plug, text: "Third-party Integrations" },
      { icon: Headphones, text: "Ongoing Store Support" },
    ],
  },
  {
    slug: "custom-website",
    href: "/products/custom-website",
    icon: Code,
    title: "Custom Coded Website",
    menuDesc: "Hand-coded, blazing-fast business websites",
    desc: "A 100% hand-coded website built with Next.js & React — no page builders, no bloat. Fast, secure, SEO-ready and fully yours.",
    features: [
      { icon: Gauge, text: "90+ PageSpeed Score" },
      { icon: Search, text: "SEO-Ready Structure" },
      { icon: Smartphone, text: "Fully Responsive" },
      { icon: Shield, text: "Secure by Design" },
      { icon: Sparkles, text: "Unique UI/UX Design" },
      { icon: Headphones, text: "Ongoing Support" },
    ],
  },
  {
    slug: "custom-ecommerce",
    href: "/products/custom-ecommerce",
    icon: ShoppingBag,
    title: "Custom Code eCommerce",
    menuDesc: "Tailor-made stores with your own admin panel",
    desc: "A fully custom-coded online store with your own admin dashboard, bKash/SSLCommerz payments and courier integration — built around your business.",
    features: [
      { icon: CreditCard, text: "bKash, Nagad & Cards" },
      { icon: Package, text: "Courier Integration" },
      { icon: ChartColumn, text: "Custom Admin Panel" },
      { icon: Zap, text: "Lightning-fast Checkout" },
      { icon: Plug, text: "API & ERP-ready" },
      { icon: Shield, text: "Full Code Ownership" },
    ],
  },
  {
    slug: "ai-chatbot",
    href: "/products/ai-chatbot",
    icon: Bot,
    title: "AI Chat Bot",
    menuDesc: "Intelligent conversational AI for your business",
    desc: "Automate customer support with intelligent AI chatbots that learn, improve over time, and answer customers 24/7 in Bangla & English.",
    features: [
      { icon: Brain, text: "Natural Language Processing" },
      { icon: MessageCircle, text: "Multi-Platform Deployment" },
      { icon: Sparkles, text: "Custom Training Data" },
      { icon: ChartColumn, text: "Conversation Analytics" },
      { icon: Globe, text: "Multi-language Support" },
      { icon: Plug, text: "CRM Integration" },
    ],
  },
  {
    slug: "landing-page",
    href: "/products/landing-page",
    icon: LayoutTemplate,
    title: "Landing Page",
    menuDesc: "High-converting pages for ads & campaigns",
    desc: "Conversion-focused landing pages for Facebook & Google ads — fast-loading, persuasive, and ready for Pixel, GA4 and order forms.",
    features: [
      { icon: Target, text: "Conversion-Focused Copy" },
      { icon: Gauge, text: "Loads in < 2 Seconds" },
      { icon: MousePointerClick, text: "Order / Lead Forms" },
      { icon: ChartColumn, text: "Pixel & GA4 Tracking" },
      { icon: Smartphone, text: "Mobile-First Design" },
      { icon: Rocket, text: "Delivery in 3–5 Days" },
    ],
  },
  {
    slug: "ecommerce-saas",
    href: "/products/ecommerce-saas",
    icon: Cloud,
    title: "eCommerce SaaS",
    menuDesc: "Your online shop on a monthly subscription",
    desc: "Start selling online in minutes with our subscription eCommerce platform — hosting, updates, payments and dashboard included. No coding needed.",
    features: [
      { icon: Store, text: "Ready Store in Minutes" },
      { icon: Cloud, text: "Hosting Included" },
      { icon: CreditCard, text: "Payment Gateways" },
      { icon: Package, text: "Order & Stock Management" },
      { icon: ChartColumn, text: "Sales Dashboard" },
      { icon: Zap, text: "Free Updates" },
    ],
  },
];
