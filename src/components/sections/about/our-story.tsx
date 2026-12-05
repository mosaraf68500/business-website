import { Award, Calendar, TrendingUp, Users, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { RemoteVisual } from "@/components/shared/remote-visual";

interface Milestone {
  year: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

const milestones: Milestone[] = [
  {
    year: "2018",
    title: "Founded",
    desc: "MS Web Solution was born with a vision to make world-class IT solutions accessible to businesses of all sizes.",
    icon: Calendar,
  },
  {
    year: "2020",
    title: "Remote-First",
    desc: "Went fully remote, collaborating online with talented designers, developers, and strategists to serve clients anywhere.",
    icon: Users,
  },
  {
    year: "2022",
    title: "100+ Projects",
    desc: "Crossed the milestone of 100 successful projects delivered across 15+ industries worldwide.",
    icon: Award,
  },
  {
    year: "2024",
    title: "AI-First Pivot",
    desc: "Embraced AI-powered solutions, integrating intelligent automation into every service we offer.",
    icon: TrendingUp,
  },
];

/** "From a Small Team to a Trusted IT Partner" – image + milestone timeline. */
export function OurStory() {
  return (
    <section id="our-story" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <MotionDiv
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <RemoteVisual variant="globe" className="sm:aspect-[4/3]" />
            </div>
            <MotionDiv
              className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-xl border border-border p-4 z-10"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">8+</span>
                </div>
                <div>
                  <p className="text-xs font-bold">Years of</p>
                  <p className="text-xs text-muted-foreground">Excellence</p>
                </div>
              </div>
            </MotionDiv>
          </MotionDiv>

          <div>
            <MotionDiv initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="text-xs sm:text-sm font-semibold text-accent uppercase tracking-widest mb-3 block">
                Our Story
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold mb-5 leading-tight">
                From a Small Team to a <span className="text-accent">Trusted IT Partner</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                What started as a small group of passionate developers working remotely has grown into a full-service IT company
                trusted by startups, SMEs, and enterprises around the world.
              </p>
            </MotionDiv>

            <div className="space-y-4">
              {milestones.map(({ year, title, desc, icon: Icon }, i) => (
                <MotionDiv
                  key={year}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex gap-4 sm:gap-5 group p-4 rounded-xl bg-card border border-border hover:border-accent/20 hover:shadow-md transition-all"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-colors">
                    <Icon size={20} className="text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">{year}</span>
                      <h3 className="font-heading font-bold text-sm sm:text-base">{title}</h3>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                </MotionDiv>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
