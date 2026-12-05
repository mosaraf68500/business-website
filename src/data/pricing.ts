import type { PricingPlan, PricingProduct } from "@/types/content";

/**
 * Placeholder pricing plans (the live site loads these from `product_pricing`).
 * Each product block is owned by the agent building that product page.
 */
const ecommercePlans: PricingPlan[] = [
  {
    product: "ecommerce",
    planName: "Starter Store",
    price: "৳25,000",
    period: "one-time",
    description: "Everything a small business needs to start selling online.",
    isHighlighted: false,
    features: [
      { text: "Up to 100 Products", included: true },
      { text: "Responsive Theme Design", included: true },
      { text: "bKash & Cash on Delivery", included: true },
      { text: "Order Management Dashboard", included: true },
      { text: "Basic SEO Setup", included: true },
      { text: "1 Month Free Support", included: true },
      { text: "Courier API Integration", included: false },
      { text: "Facebook Pixel & Analytics", included: false },
    ],
  },
  {
    product: "ecommerce",
    planName: "Business Store",
    price: "৳45,000",
    period: "one-time",
    description: "A fully custom store with integrations to grow your sales.",
    badgeText: "Most Popular",
    isHighlighted: true,
    features: [
      { text: "Unlimited Products", included: true },
      { text: "Custom UI/UX Design", included: true },
      { text: "All Payment Gateways", included: true },
      { text: "Courier API Integration", included: true },
      { text: "Coupon & Discount Engine", included: true },
      { text: "Facebook Pixel & Analytics", included: true },
      { text: "Advanced SEO Setup", included: true },
      { text: "3 Months Free Support", included: true },
    ],
  },
  {
    product: "ecommerce",
    planName: "Enterprise Store",
    price: "৳85,000",
    period: "one-time",
    description: "Multi-vendor, high-traffic commerce with dedicated support.",
    isHighlighted: false,
    features: [
      { text: "Everything in Business", included: true },
      { text: "Multi-Vendor Marketplace", included: true },
      { text: "Multi-Currency & Language", included: true },
      { text: "Fraud Protection Suite", included: true },
      { text: "Mobile-Ready API", included: true },
      { text: "Performance & Load Optimization", included: true },
      { text: "Dedicated Account Manager", included: true },
      { text: "6 Months Free Support", included: true },
    ],
  },
];
const aiChatbotPlans: PricingPlan[] = [
  {
    product: "ai-chatbot",
    planName: "Starter",
    price: "৳3,000",
    period: "/month",
    description: "A smart assistant for your website.",
    isHighlighted: false,
    features: [
      { text: "1 AI Chatbot", included: true },
      { text: "Website Widget", included: true },
      { text: "1,000 Conversations/mo", included: true },
      { text: "Custom AI Training", included: true },
      { text: "Basic Analytics", included: true },
      { text: "WhatsApp & Messenger", included: false },
      { text: "Human Handoff", included: false },
    ],
  },
  {
    product: "ai-chatbot",
    planName: "Growth",
    price: "৳7,500",
    period: "/month",
    description: "Multi-channel automation for growing brands.",
    badgeText: "Most Popular",
    isHighlighted: true,
    features: [
      { text: "3 AI Chatbots", included: true },
      { text: "Website, WhatsApp & Messenger", included: true },
      { text: "5,000 Conversations/mo", included: true },
      { text: "Multiple AI Models", included: true },
      { text: "Human Handoff", included: true },
      { text: "Analytics Dashboard", included: true },
      { text: "CRM Integration", included: false },
    ],
  },
  {
    product: "ai-chatbot",
    planName: "Enterprise",
    price: "Custom",
    description: "AI agents at scale with enterprise security.",
    isHighlighted: false,
    features: [
      { text: "Unlimited Chatbots & Agents", included: true },
      { text: "All Channels", included: true },
      { text: "Unlimited Conversations", included: true },
      { text: "CRM & Helpdesk Integrations", included: true },
      { text: "Enterprise Security & Audit Logs", included: true },
      { text: "Dedicated Account Manager", included: true },
      { text: "Priority Support", included: true },
    ],
  },
];

const customWebsitePlans: PricingPlan[] = [
  {
    product: "custom-website",
    planName: "Starter",
    price: "৳15,000",
    period: "one-time",
    description: "A fast, professional website for small businesses.",
    isHighlighted: false,
    features: [
      { text: "Up to 5 Pages", included: true },
      { text: "Custom UI Design", included: true },
      { text: "Mobile Responsive", included: true },
      { text: "Basic SEO Setup", included: true },
      { text: "Contact Form & WhatsApp", included: true },
      { text: "Admin Dashboard", included: false },
      { text: "3 Months Free Support", included: true },
    ],
  },
  {
    product: "custom-website",
    planName: "Business",
    price: "৳35,000",
    period: "one-time",
    description: "For growing brands that need more pages and control.",
    badgeText: "Most Popular",
    isHighlighted: true,
    features: [
      { text: "Up to 12 Pages", included: true },
      { text: "Premium Custom Design", included: true },
      { text: "Admin Dashboard / CMS", included: true },
      { text: "Advanced SEO & Schema", included: true },
      { text: "Blog Section", included: true },
      { text: "Speed Optimization (90+)", included: true },
      { text: "6 Months Free Support", included: true },
    ],
  },
  {
    product: "custom-website",
    planName: "Premium",
    price: "Custom",
    period: "tailored quote",
    description: "Complex websites, portals and web apps.",
    isHighlighted: false,
    features: [
      { text: "Unlimited Pages", included: true },
      { text: "Custom Features & APIs", included: true },
      { text: "Multi-language", included: true },
      { text: "Role-based Admin", included: true },
      { text: "Third-party Integrations", included: true },
      { text: "Priority Support", included: true },
      { text: "12 Months Free Support", included: true },
    ],
  },
];

const customEcommercePlans: PricingPlan[] = [
  {
    product: "custom-ecommerce",
    planName: "Growth",
    price: "৳60,000",
    period: "one-time + optional ৳2,000/mo maintenance",
    description: "A custom store for growing online businesses.",
    isHighlighted: false,
    features: [
      { text: "Custom Store Design", included: true },
      { text: "Admin Dashboard", included: true },
      { text: "bKash/Nagad & COD", included: true },
      { text: "Courier Integration (1)", included: true },
      { text: "Up to 500 Products", included: true },
      { text: "Pixel & GA4", included: true },
      { text: "Multi-vendor", included: false },
    ],
  },
  {
    product: "custom-ecommerce",
    planName: "Pro",
    price: "৳1,20,000",
    period: "one-time + optional ৳3,500/mo maintenance",
    description: "Advanced features for high-volume stores.",
    badgeText: "Most Popular",
    isHighlighted: true,
    features: [
      { text: "Everything in Growth", included: true },
      { text: "SSLCommerz & Cards", included: true },
      { text: "All Courier Integrations", included: true },
      { text: "Unlimited Products", included: true },
      { text: "Coupons, Offers & Combos", included: true },
      { text: "Advanced Reports", included: true },
      { text: "Multi-vendor", included: false },
    ],
  },
  {
    product: "custom-ecommerce",
    planName: "Enterprise",
    price: "Custom",
    period: "tailored quote",
    description: "Marketplaces and complex commerce platforms.",
    isHighlighted: false,
    features: [
      { text: "Multi-vendor Marketplace", included: true },
      { text: "Mobile App API", included: true },
      { text: "ERP / POS Integration", included: true },
      { text: "Custom Workflows", included: true },
      { text: "Load-balanced Hosting", included: true },
      { text: "Dedicated Support", included: true },
      { text: "SLA Guarantee", included: true },
    ],
  },
];

const landingPagePlans: PricingPlan[] = [
  {
    product: "landing-page",
    planName: "Basic",
    price: "৳5,000",
    period: "one-time",
    description: "A single product page to start running ads.",
    isHighlighted: false,
    features: [
      { text: "1 Landing Page", included: true },
      { text: "Mobile-First Design", included: true },
      { text: "Order Form (COD)", included: true },
      { text: "Facebook Pixel Setup", included: true },
      { text: "2 Revisions", included: true },
      { text: "Conversion API", included: false },
      { text: "Copywriting", included: false },
    ],
  },
  {
    product: "landing-page",
    planName: "Standard",
    price: "৳9,000",
    period: "one-time",
    description: "Our most popular conversion package.",
    badgeText: "Most Popular",
    isHighlighted: true,
    features: [
      { text: "1 Landing Page", included: true },
      { text: "Conversion Copywriting", included: true },
      { text: "Order Form + WhatsApp Alerts", included: true },
      { text: "Pixel + Conversion API", included: true },
      { text: "GA4 Setup", included: true },
      { text: "Unlimited Revisions", included: true },
      { text: "A/B Variant", included: false },
    ],
  },
  {
    product: "landing-page",
    planName: "Premium",
    price: "৳15,000",
    period: "one-time",
    description: "For serious advertisers scaling campaigns.",
    isHighlighted: false,
    features: [
      { text: "Everything in Standard", included: true },
      { text: "A/B Test Variant", included: true },
      { text: "Upsell & Combo Offers", included: true },
      { text: "Order Dashboard", included: true },
      { text: "Speed Optimization", included: true },
      { text: "1 Month Free Edits", included: true },
      { text: "Priority Delivery (3 days)", included: true },
    ],
  },
];

const ecommerceSaasPlans: PricingPlan[] = [
  {
    product: "ecommerce-saas",
    planName: "Starter",
    price: "৳999",
    period: "/month",
    description: "Everything you need to start selling online.",
    isHighlighted: false,
    features: [
      { text: "Up to 100 Products", included: true },
      { text: "Ready Store Themes", included: true },
      { text: "bKash & COD", included: true },
      { text: "Free Subdomain + SSL", included: true },
      { text: "Order Management", included: true },
      { text: "Custom Domain", included: false },
      { text: "Courier Integration", included: false },
    ],
  },
  {
    product: "ecommerce-saas",
    planName: "Business",
    price: "৳2,499",
    period: "/month",
    description: "For growing shops that need more power.",
    badgeText: "Most Popular",
    isHighlighted: true,
    features: [
      { text: "Up to 1,000 Products", included: true },
      { text: "Custom Domain", included: true },
      { text: "bKash, Nagad & SSLCommerz", included: true },
      { text: "Courier Integration", included: true },
      { text: "Pixel & GA4", included: true },
      { text: "Coupons & Offers", included: true },
      { text: "Priority Support", included: false },
    ],
  },
  {
    product: "ecommerce-saas",
    planName: "Pro",
    price: "৳4,999",
    period: "/month",
    description: "High-volume stores and multiple staff.",
    isHighlighted: false,
    features: [
      { text: "Unlimited Products", included: true },
      { text: "All Payment Gateways", included: true },
      { text: "All Courier Integrations", included: true },
      { text: "Staff Accounts", included: true },
      { text: "Advanced Reports", included: true },
      { text: "Priority Support", included: true },
      { text: "Free Theme Customisation", included: true },
    ],
  },
];

const plansByProduct: Record<PricingProduct, PricingPlan[]> = {
  ecommerce: ecommercePlans,
  "custom-website": customWebsitePlans,
  "custom-ecommerce": customEcommercePlans,
  "ai-chatbot": aiChatbotPlans,
  "landing-page": landingPagePlans,
  "ecommerce-saas": ecommerceSaasPlans,
};

export async function getPricingPlans(product: PricingProduct): Promise<PricingPlan[]> {
  return plansByProduct[product];
}

/**
 * "From ৳X" label from a product's cheapest listed plan (first plan with a
 * numeric price). Keeps product cards in sync with the pricing tables.
 */
export async function getStartingPrice(product: PricingProduct): Promise<string | undefined> {
  const plan = plansByProduct[product].find((p) => /\d/.test(p.price));
  if (!plan) return undefined;
  const perMonth = plan.period?.startsWith("/") ? plan.period : "";
  return `From ${plan.price}${perMonth}`;
}
