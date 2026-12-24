import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import type { ServiceHeroContent } from "@/data/services/types";
import { cn } from "@/lib/utils";

const eyebrowTone = {
  accent: "bg-accent/10 text-accent border-accent/20",
  primary: "bg-primary/10 text-primary border-primary/20",
} as const;

/** Two-column service hero: copy + CTAs on the left, image with floating stat cards on the right. */
export function ServiceHero({
  eyebrow,
  title,
  highlight,
  description,
  primaryCta,
  secondaryCta,
  highlights,
  image,
  floatingBadges: [topBadge, bottomBadge],
  glows,
}: ServiceHeroContent) {
  const EyebrowIcon = eyebrow.icon;
  const badgeLabelClass = "text-xs text-muted-foreground ml-1";

  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 md:pt-36 lg:pt-40">
      <div className="absolute inset-0 -z-10">
        <div
          className={cn(
            "absolute top-20 w-[400px] lg:w-[700px] h-[400px] lg:h-[700px] rounded-full blur-[120px]",
            glows.top,
          )}
        />
        <div
          className={cn(
            "absolute bottom-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] rounded-full blur-[100px]",
            glows.bottom,
          )}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, hsl(var(--accent)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <MotionDiv initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <span
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-6 border",
                eyebrowTone[eyebrow.tone],
              )}
            >
              <EyebrowIcon size={14} />
              {eyebrow.label}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6">
              {title} <span className="text-accent">{highlight}</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed mb-8">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8">
              <Button
                size="lg"
                asChild
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/25 group"
              >
                <Link href={primaryCta.href}>
                  {primaryCta.label}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-foreground/20 hover:border-accent hover:text-accent hover:bg-accent/5"
              >
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {highlights.map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CircleCheck size={14} className="text-accent" />
                  {item}
                </span>
              ))}
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto rounded-3xl shadow-2xl"
                width={1024}
                height={768}
              />
              <MotionDiv
                className="absolute -top-3 -right-3 bg-card rounded-xl shadow-xl border border-border px-4 py-2.5"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <span className="text-xs font-bold text-accent">{topBadge.value}</span>
                <span className={badgeLabelClass}>{topBadge.label}</span>
              </MotionDiv>
              <MotionDiv
                className="absolute -bottom-3 -left-3 bg-card rounded-xl shadow-xl border border-border px-4 py-2.5"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <span className="text-xs font-bold text-primary">{bottomBadge.value}</span>
                <span className={badgeLabelClass}>{bottomBadge.label}</span>
              </MotionDiv>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
