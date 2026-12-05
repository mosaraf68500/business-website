import { Globe, MessageSquare, PenTool, Rocket, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

import { SectionHeader } from "./section-header";

interface ProcessStep {
  step: string;
  icon: LucideIcon;
  title: string;
  desc: string;
}

const STEPS: ProcessStep[] = [
  {
    step: "01",
    icon: MessageSquare,
    title: "Consultation",
    desc: "Understanding your products, audience, and business goals to plan the perfect store.",
  },
  {
    step: "02",
    icon: PenTool,
    title: "Design & Prototype",
    desc: "Crafting a stunning, conversion-focused design with intuitive shopping experience.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Development & Testing",
    desc: "Building your store with clean code, integrations, and thorough quality assurance.",
  },
  {
    step: "04",
    icon: Globe,
    title: "Launch & Support",
    desc: "Going live with your store, training your team, and providing ongoing support.",
  },
];

export function EcommerceProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/40">
      <div className="container mx-auto">
        <SectionHeader
          eyebrow="Our Process"
          title="From Idea to"
          highlight="Live Store"
          description="A streamlined process that takes your business online in weeks, not months."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map(({ step, icon: Icon, title, desc }, index) => (
            <MotionDiv
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative p-6 rounded-2xl border border-border bg-card"
            >
              <span className="text-4xl font-heading font-black text-accent/10 absolute top-4 right-5">{step}</span>
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Icon size={20} className="text-accent" />
              </div>
              <h3 className="font-heading font-bold text-base mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
