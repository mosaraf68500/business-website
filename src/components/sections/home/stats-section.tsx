import {
  Award,
  Briefcase,
  Clock,
  Globe,
  Heart,
  Rocket,
  Shield,
  Star,
  Target,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { getSiteStats } from "@/data/stats";

import { AnimatedCounter } from "./animated-counter";

/** Icons selectable for a stat via its `iconName` (same set as the original). */
const statIcons: Record<string, LucideIcon> = {
  Briefcase,
  Users,
  Clock,
  Award,
  Star,
  Globe,
  Shield,
  Zap,
  Trophy,
  Heart,
  Target,
  Rocket,
};

/** Blue banner with animated company stats. */
export async function StatsSection() {
  const stats = await getSiteStats();

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/tech-pattern.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-accent/85" />
          <div className="relative z-10 p-8 sm:p-12 md:p-14">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((stat, i) => {
                const Icon = statIcons[stat.iconName] ?? Briefcase;
                return (
                  <MotionDiv
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-white/15 flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-white/60 text-sm sm:text-base">{stat.label}</p>
                  </MotionDiv>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
