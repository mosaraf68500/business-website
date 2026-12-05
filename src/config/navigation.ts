import {
  Code,
  Monitor,
  Palette,
  PenTool,
  TrendingUp,
  Video,
  type LucideIcon,
} from "lucide-react";

import { products } from "@/data/products/catalog";

export type MegaMenuType = "services" | "products";

export interface NavItem {
  label: string;
  href: string;
  megaType?: MegaMenuType;
}

export interface MenuLink {
  icon: LucideIcon;
  title: string;
  desc: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services", megaType: "services" },
  { label: "Products", href: "/products", megaType: "products" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const serviceLinks: MenuLink[] = [
  { icon: Code, title: "Web Development", desc: "React, Next.js & modern frameworks", href: "/services/web-development" },
  { icon: Palette, title: "UI/UX Design", desc: "User-centric design & prototyping", href: "/services/ui-ux-design" },
  { icon: TrendingUp, title: "Digital Marketing", desc: "SEO, PPC & social media growth", href: "/services/digital-marketing" },
  { icon: PenTool, title: "Graphics Design", desc: "Branding, logos & illustrations", href: "/services/graphics-design" },
  { icon: Monitor, title: "Software Development", desc: "Enterprise apps, CRM & SaaS", href: "/services/software-development" },
  { icon: Video, title: "Video Editing", desc: "Motion graphics & post-production", href: "/services/video-editing" },
];

/** Products mega menu — generated from the product catalogue. */
export const productLinks: MenuLink[] = products.map(({ icon, title, menuDesc, href }) => ({
  icon,
  title,
  desc: menuDesc,
  href,
}));

export const footerQuickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Schedule a Call", href: "/book-call" },
  { label: "Contact", href: "/contact" },
];

export const footerServiceLinks = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Software Development", href: "/services/software-development" },
  { label: "Video Editing", href: "/services/video-editing" },
  { label: "Graphics Design", href: "/services/graphics-design" },
];
