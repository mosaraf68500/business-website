/**
 * Global site configuration.
 *
 * In the original site these values come from the `site_settings` table.
 * The values below are the frontend fallbacks; once the backend/dashboard is
 * built, replace `siteSettings` with data fetched from the API.
 */
export const siteConfig = {
  name: "MS Web Solution",
  url: "https://mswebsolution.com",
  ogImage: "https://mswebsolution.com/images/hero-home.jpg",
  title: "Web Development, Software & Digital Marketing Agency",
  description:
    "MS Web Solution delivers web & software development, UI/UX, digital marketing, design, eCommerce, custom websites, landing pages, video editing, and AI chatbot solutions — 100% remote, serving clients worldwide.",
  keywords: [
    "web development",
    "software development",
    "digital marketing",
    "UI/UX design",
    "graphics design",
    "video editing",
    "IT agency",
    "eCommerce",
    "custom website",
    "landing page",
    "eCommerce SaaS",
    "remote IT agency",
    "AI chatbot",
  ],
  themeColor: "#1e40af",
} as const;

export const siteSettings = {
  email: "hello@mswebsolution.com",
  supportEmail: "support@mswebsolution.com",
  phone: "+880 1783-176838",
  whatsappUrl: "https://wa.me/8801783176838",
  /** Human-readable WhatsApp number shown in the UI. */
  whatsappNumber: "+880 1783-176838",
  /** We are a fully remote company — no physical office. */
  addressShort: "100% Remote · Serving clients worldwide",
  callHours: "Sat - Thu, 10AM - 8PM (GMT+6)",
  workingDays: "Sat - Thu: 10AM - 8PM (GMT+6)",
  weekend: "WhatsApp replies within 24 hours",
  // Social profiles: add real URLs to show the icons in the footer.
  facebookUrl: "",
  twitterUrl: "",
  linkedinUrl: "",
  instagramUrl: "",
} as const;

export type SiteSettings = typeof siteSettings;
