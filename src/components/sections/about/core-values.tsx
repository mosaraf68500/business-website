import { Globe, Heart, MessageSquare, RefreshCw, Shield, Zap, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

import { SectionHeading } from "./section-heading";

interface CoreValue {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const values: CoreValue[] = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "Transparent communication, honest timelines, and ethical business practices in everything we do.",
  },
  {
    icon: Zap,
    title: "Innovation",
    desc: "We stay ahead of trends, constantly learning and adopting cutting-edge technologies for our clients.",
  },
  {
    icon: Heart,
    title: "Client-First",
    desc: "Your success is our success. We go the extra mile to ensure every project exceeds expectations.",
  },
  {
    icon: RefreshCw,
    title: "Agility",
    desc: "Fast iterations, continuous feedback, and adaptable processes that respond to changing needs.",
  },
  {
    icon: MessageSquare,
    title: "Collaboration",
    desc: "We work as an extension of your team, fostering open dialogue and shared ownership of outcomes.",
  },
  {
    icon: Globe,
    title: "Global Mindset",
    desc: "Serving clients worldwide with culturally aware solutions that resonate across markets and audiences.",
  },
];

/** "The Principles That Guide Us" – six core value cards. */
export function CoreValues() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <SectionHeading
          eyebrow="Our Values"
          title={
            <>
              The Principles That <span className="text-accent">Guide Us</span>
            </>
          }
          description="These core values shape every decision, every line of code, and every client relationship at MS Web Solution."
        />

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {values.map(({ icon: Icon, title, desc }, i) => (
            <MotionDiv
              key={title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group rounded-2xl bg-card border border-border p-5 sm:p-6 hover:border-accent/30 hover:shadow-lg transition-all text-center sm:text-left"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto sm:mx-0 group-hover:bg-primary group-hover:scale-105 transition-all">
                <Icon size={20} className="text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-sm sm:text-base mb-2">{title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{desc}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
