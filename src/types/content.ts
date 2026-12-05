/**
 * Content models. These mirror the original site's database tables
 * (snake_case columns mapped to camelCase) so that the future backend can
 * return the same shapes without touching UI components.
 */

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  /** Tailwind gradient classes used as the card accent, e.g. "from-blue-500 to-cyan-500". */
  color: string;
  imageUrl: string;
  tags: string[];
  year?: string;
  client?: string;
  duration?: string;
  challenge?: string;
  solution?: string;
  results?: string[];
  testimonialQuote?: string;
  testimonialName?: string;
  testimonialRole?: string;
  link?: string;
  galleryImages?: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  /** Initials. */
  avatar: string;
  rating: number;
}

export interface TrustedLogo {
  name: string;
  logoUrl: string;
}

export interface SiteStat {
  label: string;
  value: number;
  suffix: string;
  /** lucide-react icon name, e.g. "Briefcase". */
  iconName: string;
}

export type PricingProduct =
  | "ecommerce"
  | "custom-website"
  | "custom-ecommerce"
  | "ai-chatbot"
  | "landing-page"
  | "ecommerce-saas";

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  product: PricingProduct;
  planName: string;
  /** Display price, e.g. "৳25,000" or "Custom". */
  price: string;
  period?: string;
  description?: string;
  badgeText?: string;
  isHighlighted?: boolean;
  features: PricingFeature[];
}
