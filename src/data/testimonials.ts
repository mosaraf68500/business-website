import type { Testimonial } from "@/types/content";

/**
 * Client testimonials (the live site reads the `testimonials` table).
 * The first entry is the original site's in-code fallback; the rest are
 * placeholders so the carousel behaves like the live site. Replace with real data.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    text: "MS Web Solution completely transformed our online presence. Their team delivered a stunning website that increased our leads by 300%.",
    avatar: "SJ",
    rating: 5,
  },
  {
    name: "Rafiqul Islam",
    role: "Founder, ShopBD",
    text: "Our eCommerce store went live ahead of schedule. Checkout is fast, the admin panel is easy to use, and online sales doubled within three months.",
    avatar: "RI",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Operations Director, Nexa Logistics",
    text: "Our custom-coded eCommerce store replaced three disconnected tools. Orders, stock and courier booking now live in one dashboard, and checkout is noticeably faster.",
    avatar: "MC",
    rating: 5,
  },
  {
    name: "Nusrat Jahan",
    role: "Marketing Lead, GreenLeaf Organics",
    text: "Their SEO and paid campaigns brought us consistent, qualified traffic. The team is transparent, data-driven and always quick to respond.",
    avatar: "NJ",
    rating: 5,
  },
  {
    name: "David Miller",
    role: "Product Manager, CloudNest",
    text: "From UX research to the final UI, MS Web Solution made our SaaS dashboard genuinely enjoyable to use. User onboarding time dropped by half.",
    avatar: "DM",
    rating: 5,
  },
  {
    name: "Tanvir Ahmed",
    role: "Managing Director, Ahmed Group",
    text: "The AI chatbot now handles most of our customer queries around the clock. Support costs are down and customer satisfaction is up.",
    avatar: "TA",
    rating: 5,
  },
];

export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials;
}
