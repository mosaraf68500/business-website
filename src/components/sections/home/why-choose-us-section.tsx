import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, DollarSign, Headphones, Shield, Users, Zap, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { RemoteVisual } from "@/components/shared/remote-visual";
import { Button } from "@/components/ui/button";

import { SectionBadge } from "./section-badge";

const reasons: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Users, title: "Remote Experts", desc: "Skilled developers, designers & marketers working online for you." },
  { icon: Headphones, title: "Fast Support", desc: "Replies within 24 hours on WhatsApp & email." },
  { icon: Zap, title: "Agile Process", desc: "Sprint-based development with weekly demos." },
  { icon: DollarSign, title: "Competitive Pricing", desc: "Enterprise-quality at startup-friendly prices." },
  { icon: Shield, title: "Security First", desc: "Secure code, SSL and regular backups on every project." },
  { icon: Clock, title: "On-Time Delivery", desc: "Clear milestones with weekly progress updates." },
];

const remotePerks = [
  "Kick-off on Google Meet or Zoom",
  "Live preview link from week one",
  "Weekly updates on WhatsApp",
  "Pay by milestone — bKash, bank or card",
];

/** "Why MS Web Solution" image + pitch, followed by a grid of reasons. */
export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-16 sm:py-20 lg:py-24 bg-muted/50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 lg:mb-24">
          <MotionDiv
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <RemoteVisual variant="board" className="sm:aspect-[4/3]" />
            </div>
            <MotionDiv
              className="hidden sm:block absolute -bottom-5 -right-5 bg-accent rounded-2xl px-4 py-3 sm:p-5 shadow-xl shadow-accent/30 z-10"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <p className="text-xl sm:text-2xl font-heading font-bold text-accent-foreground">Weekly</p>
              <p className="text-xs text-accent-foreground/80">Progress Updates</p>
            </MotionDiv>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionBadge>Why MS Web Solution</SectionBadge>
            <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight mb-5">
              The Partner You Can
              <br />
              <span className="text-accent">Trust &amp; Rely On</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              No office visits, no chasing for updates. You work directly with the people building your product —
              fully online, fully transparent.
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-3 mb-8">
              {remotePerks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-sm font-medium">
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  {perk}
                </li>
              ))}
            </ul>
            <Button
              asChild
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground group h-12 px-8"
            >
              <Link href="/book-call">
                Book a Free Call{" "}
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </MotionDiv>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {reasons.map((reason, i) => (
            <MotionDiv
              key={reason.title}
              className="relative p-6 sm:p-7 rounded-2xl bg-card border border-border hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 group overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-accent/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                  <reason.icon size={22} className="text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-base sm:text-lg mb-1.5">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.desc}</p>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
