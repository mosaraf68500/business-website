import { CodeXml, Pencil, Rocket, Search, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

import { SectionHeader } from "./section-header";

interface ProcessStep {
  icon: LucideIcon;
  step: string;
  title: string;
  desc: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: Search,
    step: "01",
    title: "Discovery & Research",
    desc: "We dive deep into your business, audience, and goals to craft a strategy that aligns with your vision.",
  },
  {
    icon: Pencil,
    step: "02",
    title: "Design & Prototype",
    desc: "Interactive wireframes and pixel-perfect designs reviewed and refined until you're 100% satisfied.",
  },
  {
    icon: CodeXml,
    step: "03",
    title: "Development & Testing",
    desc: "Clean, scalable code built with modern frameworks. Rigorous QA ensures a bug-free launch.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch & Support",
    desc: "Seamless deployment with ongoing maintenance, analytics monitoring, and performance optimization.",
  },
];

export function PortfolioProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <SectionHeader
          className="mb-12"
          badge="How We Work"
          title="Our Proven "
          highlight="Process"
          description="A streamlined workflow that delivers results on time, every time."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {PROCESS_STEPS.map(({ icon: Icon, step, title, desc }, i) => (
            <MotionDiv
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-6 rounded-2xl border border-border bg-card text-center group hover:border-accent/30 transition-colors"
            >
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold bg-accent text-accent-foreground px-3 py-1 rounded-full">
                Step {step}
              </span>
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mt-3 mb-4 group-hover:bg-accent transition-colors">
                <Icon size={24} className="text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-base mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              {i < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 border-t border-dashed border-accent/30" />
              )}
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
