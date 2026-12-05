import { Briefcase, Clock, Globe, Users, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { getSiteStats } from "@/data/stats";

import { SectionHeader } from "./section-header";

const ICONS: Record<string, LucideIcon> = { Briefcase, Users, Clock, Globe };

/** Same numbers as the home page — one source of truth in `@/data/stats`. */
export async function PortfolioStats() {
  const STATS = (await getSiteStats()).map((s) => ({
    icon: ICONS[s.iconName] ?? Briefcase,
    value: `${s.value}${s.suffix}`,
    label: s.label,
  }));
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <SectionHeader
          className="mb-12"
          title="Numbers That "
          highlight="Matter"
          description="Delivered fully online, for clients across the world."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {STATS.map(({ icon: Icon, value, label }, i) => (
            <MotionDiv
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-card border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Icon size={22} className="text-accent" />
              </div>
              <p className="font-heading text-3xl sm:text-4xl font-bold text-accent mb-1">{value}</p>
              <p className="text-sm text-muted-foreground font-medium">{label}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
