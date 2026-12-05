import Link from "next/link";
import { ArrowRight, Code, Monitor, Palette, PenTool, TrendingUp, Video, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

import { SectionBadge } from "./section-badge";

interface ServiceCard {
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
  href: string;
}

const services: ServiceCard[] = [
  {
    icon: Code,
    title: "Web Development",
    desc: "Custom websites built with React, Next.js, and modern frameworks. Fully responsive, SEO-optimized, and blazing fast.",
    tags: ["React", "Next.js", "TypeScript"],
    href: "/services/web-development",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-centric designs from wireframes to pixel-perfect prototypes. We create interfaces that users love and that convert.",
    tags: ["Figma", "Prototyping", "User Research"],
    href: "/services/ui-ux-design",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Strategic SEO, PPC campaigns, and social media management that boost your visibility and generate qualified leads.",
    tags: ["SEO", "Google Ads", "Analytics"],
    href: "/services/digital-marketing",
  },
  {
    icon: PenTool,
    title: "Graphics Design",
    desc: "Stunning logos, brand identity kits, social media creatives, and print materials that tell your brand story.",
    tags: ["Branding", "Logo", "Illustration"],
    href: "/services/graphics-design",
  },
  {
    icon: Monitor,
    title: "Software Development",
    desc: "Enterprise-grade applications, CRM systems, and custom SaaS platforms built with scalability in mind.",
    tags: ["SaaS", "API", "Cloud"],
    href: "/services/software-development",
  },
  {
    icon: Video,
    title: "Video Editing",
    desc: "Professional video production, motion graphics, and post-production for advertisements, reels, and corporate content.",
    tags: ["After Effects", "Premiere", "Motion"],
    href: "/services/video-editing",
  },
];

/** "Services That Deliver Results" grid of service cards. */
export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-muted/50">
      <div className="container mx-auto">
        <MotionDiv
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge>Our Services</SectionBadge>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            Services That <span className="text-accent">Deliver Results</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
            Comprehensive digital solutions designed to help your business thrive.
          </p>
        </MotionDiv>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <Link key={service.title} href={service.href}>
              <MotionDiv
                className="group relative p-7 rounded-2xl border border-border bg-card hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 cursor-pointer overflow-hidden h-full"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent transition-colors duration-300">
                    <service.icon
                      size={26}
                      className="text-accent group-hover:text-accent-foreground transition-colors duration-300"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{service.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-accent/5 text-xs font-medium text-accent/80 border border-accent/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center text-sm text-accent font-semibold">
                    Learn More <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </MotionDiv>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
