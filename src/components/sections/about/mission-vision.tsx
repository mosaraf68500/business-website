import { Eye, Lightbulb, Target, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./section-heading";

interface Pillar {
  icon: LucideIcon;
  title: string;
  desc: string;
  /** Highlighted (solid accent) card. */
  accent: boolean;
}

const pillars: Pillar[] = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To empower businesses with innovative, reliable, and affordable digital solutions that drive measurable growth and create lasting impact in the digital economy.",
    accent: true,
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "To become a globally recognized IT partner known for transforming ideas into exceptional digital products — making advanced technology accessible to every business.",
    accent: false,
  },
  {
    icon: Lightbulb,
    title: "Our Approach",
    desc: "We combine agile methodology with deep industry expertise. Every project starts with understanding your goals, followed by iterative development with continuous feedback loops.",
    accent: false,
  },
];

const highlights = [
  { number: "15+", label: "Industries Served" },
  { number: "100%", label: "Remote & Online" },
  { number: "<24h", label: "Reply Time" },
];

/** "Mission, Vision & Approach" cards plus a small stats strip. */
export function MissionVision() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/tech-pattern.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.03]" />
        <div className="absolute inset-0 bg-secondary/80" />
      </div>

      <div className="container mx-auto">
        <SectionHeading
          eyebrow="What Drives Us"
          title={
            <>
              Mission, Vision & <span className="text-accent">Approach</span>
            </>
          }
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map(({ icon: Icon, title, desc, accent }, i) => (
            <MotionDiv
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className={cn(
                "rounded-2xl p-6 sm:p-8 border transition-all duration-300 hover:shadow-xl",
                accent
                  ? "bg-accent text-accent-foreground border-accent shadow-lg shadow-accent/15"
                  : "bg-card border-border hover:border-accent/20",
              )}
            >
              <div
                className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center mb-5",
                  accent ? "bg-white/20" : "bg-accent/10",
                )}
              >
                <Icon size={26} className={accent ? "text-white" : "text-accent"} />
              </div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl mb-3">{title}</h3>
              <p className={cn("text-sm leading-relaxed", accent ? "text-white/80" : "text-muted-foreground")}>{desc}</p>
            </MotionDiv>
          ))}
        </div>

        <MotionDiv
          className="mt-12 grid grid-cols-3 gap-6 p-6 rounded-2xl bg-card border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {highlights.map(({ number, label }) => (
            <div key={label} className="text-center">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-accent">{number}</p>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
