import { MotionDiv } from "@/components/shared/motion";
import { RemoteVisual } from "@/components/shared/remote-visual";
import type { IconCardItem } from "@/data/services/types";
import { cn } from "@/lib/utils";

import { ServiceEyebrow } from "./section-heading";

interface ServiceWhyUsProps {
  image?: string;
  visual?: "call" | "globe" | "board";
  items: IconCardItem[];
  /** `comfortable` (web development) uses slightly larger cards than `compact` (all other pages). */
  density?: "comfortable" | "compact";
}

const densityStyles = {
  comfortable: { grid: "gap-5", iconBox: "w-11 h-11", iconSize: 20, title: "text-base mb-1.5" },
  compact: { grid: "gap-4", iconBox: "w-10 h-10", iconSize: 18, title: "text-sm mb-1" },
} as const;

/** Image + "Why Us – Built With Excellence" feature grid. */
export function ServiceWhyUs({ image, visual, items, density = "compact" }: ServiceWhyUsProps) {
  const styles = densityStyles[density];

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <MotionDiv
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {visual || !image ? (
              <RemoteVisual variant={visual ?? "board"} className="sm:aspect-[16/10]" />
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="" className="w-full h-auto rounded-3xl shadow-2xl" width={1024} height={640} loading="lazy" />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-background/20 via-transparent to-transparent" />
              </>
            )}
          </MotionDiv>

          <MotionDiv initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <ServiceEyebrow>Why Us</ServiceEyebrow>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Built With <span className="text-accent">Excellence</span>
            </h2>
            <div className={cn("grid sm:grid-cols-2", styles.grid)}>
              {items.map((item) => (
                <div
                  key={item.title}
                  className="group p-5 rounded-xl border border-border bg-card hover:border-accent/20 transition-all"
                >
                  <div
                    className={cn(
                      "rounded-lg bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent transition-colors",
                      styles.iconBox,
                    )}
                  >
                    <item.icon
                      size={styles.iconSize}
                      className="text-accent group-hover:text-accent-foreground transition-colors"
                    />
                  </div>
                  <h3 className={cn("font-heading font-bold", styles.title)}>{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
