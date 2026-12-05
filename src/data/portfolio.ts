import type { PortfolioProject } from "@/types/content";

/**
 * Placeholder portfolio projects (the live site loads these from the
 * `portfolio_projects` table, filtered by `is_published` and ordered by
 * `display_order`). Array order here == display order.
 *
 * Categories are free text in the original CMS; the portfolio filter tabs are
 * derived from the distinct categories present in this list.
 *
 * TODO(backend): replace the getters below with API calls.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "shopnobd-fashion-store",
    title: "ShopnoBD Fashion Store",
    category: "E-Commerce",
    description:
      "A conversion-focused fashion e-commerce platform with bKash/Nagad payments, real-time inventory and a lightning-fast mobile shopping experience.",
    color: "from-accent/80 to-primary/40",
    imageUrl: "/images/theme-fashion.webp",
    tags: ["Next.js", "Laravel", "bKash"],
    year: "2025",
    client: "ShopnoBD Ltd.",
    duration: "4 months",
    challenge:
      "ShopnoBD was running its online sales through Facebook pages and a slow WordPress store. Checkout abandonment was above 70%, stock levels were tracked manually across three warehouses, and the site took over 8 seconds to load on mobile networks — where 85% of their customers shop.",
    solution:
      "We built a headless storefront with Next.js backed by a Laravel commerce API. Local payment gateways (bKash, Nagad, SSLCommerz) were integrated into a single-page checkout, inventory was centralised with real-time sync across warehouses, and images are served through an edge CDN with automatic WebP conversion.",
    results: ["3.2x increase in online revenue", "62% lower cart abandonment", "1.4s average mobile load time", "40K+ orders in first 6 months"],
    testimonialQuote:
      "MS Web Solution completely transformed how we sell online. The new store is fast, beautiful and our customers love the checkout. Sales tripled within the first quarter.",
    testimonialName: "Farhana Rahman",
    testimonialRole: "Founder, ShopnoBD",
    link: "https://example.com",
    galleryImages: ["/images/theme-fashion.webp", "/images/theme-watch.webp", "/images/theme-digital.webp"],
  },
  {
    slug: "dokanhub-saas",
    title: "DokanHub eCommerce SaaS",
    category: "Software",
    description:
      "A multi-tenant eCommerce SaaS where small sellers launch a branded online shop in minutes — themes, payments, courier booking and a sales dashboard on a monthly plan.",
    color: "from-primary to-primary/60",
    imageUrl: "/images/theme-gadget.webp",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    year: "2024",
    client: "DokanHub",
    duration: "6 months",
    challenge:
      "Thousands of Facebook sellers wanted their own website but couldn't afford custom development or manage WordPress hosting, plugins and security on their own.",
    solution:
      "We built a multi-tenant SaaS platform with ready themes, custom domains, bKash/Nagad and COD payments, one-click Steadfast & Pathao courier booking, and a mobile-friendly store manager — all on affordable monthly plans.",
    results: ["1,200+ stores launched", "Store setup in under 10 minutes", "99.9% platform uptime", "35% average sales growth for sellers"],
    testimonialQuote:
      "We went from Facebook-only selling to a real online shop in one afternoon. Orders and courier booking are now a single click.",
    testimonialName: "Mahmudul Hasan",
    testimonialRole: "Founder, DokanHub",
    galleryImages: ["/images/theme-gadget.webp", "/images/theme-watch.webp", "/images/theme-digital.webp"],
  },
  {
    slug: "medicare-clinic-portal",
    title: "MediCare Clinic Portal",
    category: "Web Development",
    description:
      "A patient-first healthcare website with online appointment booking, doctor profiles, digital prescriptions and a secure patient dashboard.",
    color: "from-primary/90 to-accent/50",
    imageUrl: "/images/hero-webdev.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2025",
    client: "MediCare Diagnostics",
    duration: "3 months",
    challenge:
      "MediCare's phone lines were overwhelmed with appointment requests, and patients had to visit in person to collect reports. Their outdated website was not mobile friendly and ranked poorly in local search.",
    solution:
      "We designed and developed a fast, accessible portal with real-time slot booking, SMS reminders and a secure dashboard where patients can download reports and prescriptions. Structured data and local SEO were built in from day one.",
    results: ["65% of bookings now online", "45% fewer phone inquiries", "Top 3 local search ranking", "98 Lighthouse performance score"],
    testimonialQuote:
      "Our patients can now book and get their reports from their phone. The team understood healthcare workflows and delivered ahead of schedule.",
    testimonialName: "Dr. Kamrul Islam",
    testimonialRole: "Managing Director, MediCare Diagnostics",
    link: "https://example.com",
    galleryImages: ["/images/hero-webdev.jpg", "/images/uiux-process.jpg"],
  },
  {
    slug: "finpay-mobile-banking-ui",
    title: "FinPay Mobile Banking UI",
    category: "UI/UX Design",
    description:
      "End-to-end UX research and UI design for a digital wallet app, delivering a clean design system and an onboarding flow users complete in under two minutes.",
    color: "from-accent/80 to-primary/40",
    imageUrl: "/images/hero-uiux.jpg",
    tags: ["Figma", "Design System", "Prototyping"],
    year: "2024",
    client: "FinPay Technologies",
    duration: "10 weeks",
    challenge:
      "FinPay's existing app had a 4-step KYC flow that 60% of new users abandoned, inconsistent components across screens, and low ratings citing a confusing interface.",
    solution:
      "We ran user interviews and usability tests, then redesigned the information architecture around the three most frequent tasks. A component-based design system in Figma with 200+ components and interactive prototypes ensured developers could ship pixel-perfect screens fast.",
    results: ["Onboarding completion up 48%", "App rating 3.6 → 4.7", "200+ reusable components", "35% faster dev handoff"],
    testimonialQuote:
      "The research-driven approach made all the difference. Our users finally understand the app, and our developers love the design system.",
    testimonialName: "Tanvir Ahmed",
    testimonialRole: "Product Lead, FinPay",
    galleryImages: ["/images/uiux-process.jpg", "/images/graphics-workspace.jpg"],
  },
  {
    slug: "growthlab-digital-campaign",
    title: "GrowthLab Lead Gen Campaign",
    category: "Digital Marketing",
    description:
      "A full-funnel digital marketing campaign combining SEO, Meta & Google Ads and marketing automation to scale qualified leads for a real-estate developer.",
    color: "from-primary/70 to-primary/30",
    imageUrl: "/images/hero-marketing.jpg",
    tags: ["SEO", "Google Ads", "Meta Ads"],
    year: "2025",
    client: "GrowthLab Properties",
    duration: "6 months",
    challenge:
      "GrowthLab was spending heavily on ads with a cost per lead above ৳1,800 and no way to attribute sales to campaigns. Organic traffic was almost non-existent.",
    solution:
      "We rebuilt their landing pages for conversion, set up server-side tracking and CRM integration, and restructured ad accounts around high-intent audiences. A content-led SEO strategy targeted 120+ local property keywords.",
    results: ["Cost per lead down 57%", "4.1x return on ad spend", "310% organic traffic growth", "1,200+ qualified leads"],
    testimonialQuote:
      "For the first time we know exactly which campaign brings buyers. MS Web Solution's team is data-driven and incredibly responsive.",
    testimonialName: "Nusrat Jahan",
    testimonialRole: "Head of Marketing, GrowthLab",
    galleryImages: ["/images/hero-marketing.jpg", "/images/hero-graphics.jpg"],
  },
  {
    slug: "freshmart-grocery-delivery",
    title: "FreshMart Grocery Delivery",
    category: "E-Commerce",
    description:
      "An online grocery platform with slot-based delivery, subscription baskets and a rider app, built to handle daily peaks of thousands of orders.",
    color: "from-accent to-primary/50",
    imageUrl: "/images/theme-grocery.webp",
    tags: ["React", "Laravel", "Flutter"],
    year: "2024",
    client: "FreshMart BD",
    duration: "5 months",
    challenge:
      "FreshMart took orders over phone and WhatsApp, causing missed orders, stock mismatches and delivery delays during peak hours.",
    solution:
      "We launched a web store and mobile app with delivery-slot booking, recurring subscription baskets and an admin panel for picking and packing. A lightweight rider app tracks deliveries in real time.",
    results: ["5,000+ daily orders at peak", "92% on-time deliveries", "28% repeat subscription rate", "Zero missed orders"],
    galleryImages: ["/images/theme-grocery.webp", "/images/hero-ecommerce.jpg"],
  },
  {
    slug: "eduhub-learning-platform",
    title: "EduHub Learning Platform",
    category: "Web Development",
    description:
      "A scalable learning management system with live classes, recorded courses, quizzes and certificates for one of the country's fastest-growing ed-tech startups.",
    color: "from-primary/60 to-accent/30",
    imageUrl: "/images/hero-software.jpg",
    tags: ["Next.js", "Node.js", "MongoDB"],
    year: "2023",
    client: "EduHub Academy",
    duration: "6 months",
    challenge:
      "EduHub's third-party LMS could not handle traffic spikes during live classes and charged per-student fees that made scaling unprofitable.",
    solution:
      "We built a custom LMS with adaptive video streaming, live class integration, auto-graded quizzes and certificate generation, deployed on auto-scaling cloud infrastructure.",
    results: ["50K+ active learners", "99.9% uptime during live classes", "70% lower platform costs", "4.8★ student satisfaction"],
    testimonialQuote:
      "The platform scaled effortlessly as we grew from 5,000 to 50,000 students. MS Web Solution is a true technology partner.",
    testimonialName: "Rafiq Chowdhury",
    testimonialRole: "CEO, EduHub Academy",
    galleryImages: ["/images/hero-software.jpg", "/images/hero-video.jpg"],
  },
  {
    slug: "shopbot-ai-assistant",
    title: "ShopBot AI Sales Assistant",
    category: "Software",
    description:
      "An AI chatbot that answers product questions, tracks orders and recovers abandoned carts across Messenger, WhatsApp and the web — in Bangla and English.",
    color: "from-primary to-accent/70",
    imageUrl: "/images/hero-chatbot.jpg",
    tags: ["AI", "OpenAI", "WhatsApp API"],
    year: "2025",
    client: "TechZone Gadgets",
    duration: "2 months",
    challenge:
      "TechZone's support team received 3,000+ repetitive messages daily about stock, prices and order status, causing slow replies and lost sales.",
    solution:
      "We trained a bilingual AI assistant on their product catalogue and order system, connected it to Messenger, WhatsApp and their website, and added a seamless hand-off to human agents for complex queries.",
    results: ["80% of chats auto-resolved", "Reply time under 5 seconds", "22% more recovered carts", "24/7 bilingual support"],
    galleryImages: ["/images/theme-gadget.webp", "/images/hero-chatbot.jpg"],
  },
];

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  return portfolioProjects;
}

export async function getPortfolioProject(slug: string): Promise<PortfolioProject | undefined> {
  return portfolioProjects.find((p) => p.slug === slug);
}
